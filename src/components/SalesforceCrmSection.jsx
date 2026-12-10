import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Cloud,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  LogOut,
  Pencil,
  Check,
  X,
  Copy,
  Shield,
  Users,
  Linkedin
} from 'lucide-react';

export function SalesforceCrmSection({ searchQuery }) {
  const [status, setStatus] = useState({
    connected: false,
    loginUrl: 'https://login.salesforce.com',
    instanceUrl: null,
    redirectUri: 'http://localhost:5173/api/salesforce/oauth/callback',
    hasServerClientId: false,
    serverClientIdPreview: null,
    hasServerClientSecret: false,
    scope: 'api (Contacts & Leads only)',
    lastSyncedAt: null,
    lastError: null,
    fieldMetadata: { Contact: null, Lead: null }
  });
  const [loginUrl, setLoginUrl] = useState('https://login.salesforce.com');
  const [clientId, setClientId] = useState('');
  const [records, setRecords] = useState([]);
  const [counts, setCounts] = useState({ contacts: 0, leads: 0, total: 0 });
  const [objectFilter, setObjectFilter] = useState('All'); // All | Contact | Lead
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [isLoadingRecords, setIsLoadingRecords] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [copiedUri, setCopiedUri] = useState(false);

  // Inline LinkedIn editor state
  const [editingKey, setEditingKey] = useState(null);
  const [editUrlValue, setEditUrlValue] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [saveNotice, setSaveNotice] = useState(null);

  const fetchRecords = useCallback(async () => {
    setIsLoadingRecords(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/salesforce/records', { credentials: 'include' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load Salesforce Contacts & Leads.');
      }
      setRecords(data.records || []);
      setCounts(data.counts || { contacts: 0, leads: 0, total: 0 });
      if (data.fieldMetadata) {
        setStatus((prev) => ({
          ...prev,
          fieldMetadata: data.fieldMetadata,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt
        }));
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoadingRecords(false);
    }
  }, []);

  const fetchStatus = useCallback(async () => {
    setIsLoadingStatus(true);
    try {
      const res = await fetch('/api/salesforce/status', { credentials: 'include' });
      if (!res.ok) {
        throw new Error('Salesforce OAuth backend server is not reachable on /api/salesforce/status.');
      }
      const data = await res.json();
      setStatus(data);
      if (data.loginUrl) setLoginUrl(data.loginUrl);
      if (data.lastError) setErrorMsg(data.lastError);
      if (data.connected) {
        await fetchRecords();
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoadingStatus(false);
    }
  }, [fetchRecords]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleConnectOAuth = async (e) => {
    e.preventDefault();
    setIsConnecting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/salesforce/oauth/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          loginUrl,
          clientId: clientId.trim()
        })
      });
      const data = await res.json();
      if (!res.ok || !data.authorizeUrl) {
        throw new Error(data.error || 'Unable to start Salesforce OAuth flow.');
      }
      window.location.href = data.authorizeUrl;
    } catch (err) {
      setErrorMsg(err.message);
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    setErrorMsg(null);
    setSaveNotice(null);
    try {
      await fetch('/api/salesforce/disconnect', {
        method: 'POST',
        credentials: 'include'
      });
      setRecords([]);
      setCounts({ contacts: 0, leads: 0, total: 0 });
      await fetchStatus();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleCopyRedirectUri = async () => {
    try {
      await navigator.clipboard.writeText(status.redirectUri);
      setCopiedUri(true);
      setTimeout(() => setCopiedUri(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const startEditing = (rec) => {
    setEditingKey(`${rec.objectType}:${rec.id}`);
    setEditUrlValue(rec.linkedinUrl || '');
    setSaveNotice(null);
    setErrorMsg(null);
  };

  const cancelEditing = () => {
    setEditingKey(null);
    setEditUrlValue('');
  };

  const saveLinkedInUrl = async (rec) => {
    setIsSavingEdit(true);
    setErrorMsg(null);
    setSaveNotice(null);
    try {
      const res = await fetch('/api/salesforce/records/linkedin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          objectType: rec.objectType,
          recordId: rec.id,
          linkedinUrl: editUrlValue.trim()
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update LinkedIn URL.');
      }
      setRecords((prev) =>
        prev.map((item) =>
          item.id === rec.id && item.objectType === rec.objectType
            ? {
                ...item,
                linkedinUrl: data.linkedinUrl,
                linkedinStatus: data.savedInSalesforce
                  ? 'verified_salesforce'
                  : data.linkedinUrl
                    ? 'local_override'
                    : 'missing_value'
              }
            : item
        )
      );
      setSaveNotice(
        data.savedInSalesforce
          ? `Updated ${rec.name}'s ${data.fieldApiName} in Salesforce.`
          : data.note || `Updated ${rec.name}'s LinkedIn URL in session.`
      );
      setEditingKey(null);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsSavingEdit(false);
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (objectFilter !== 'All' && rec.objectType !== objectFilter) return false;
      if (!q) return true;
      return (
        rec.name.toLowerCase().includes(q) ||
        (rec.companyOrAccount || '').toLowerCase().includes(q) ||
        (rec.title || '').toLowerCase().includes(q) ||
        (rec.email || '').toLowerCase().includes(q)
      );
    });
  }, [records, objectFilter, searchQuery]);

  return (
    <section id="crm" aria-labelledby="crm-heading" className="glass-card rounded-2xl p-5 sm:p-6 scroll-mt-24 animate-slide-up">
      {/* Header & Connection Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-glowBlue">
            <Cloud className="w-5 h-5" />
          </div>
          <div>
            <h2 id="crm-heading" className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Salesforce Org Integration &amp; LinkedIn Profiles
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              OAuth 2.0 PKCE · Scoped strictly to Contacts &amp; Leads · No unverified URLs
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isLoadingStatus ? (
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Checking status...
            </span>
          ) : status.connected ? (
            <>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Connected: {status.instanceUrl}
              </span>
              <button
                type="button"
                onClick={fetchRecords}
                disabled={isLoadingRecords}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-navy-900/80 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500/40 transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRecords ? 'animate-spin' : ''}`} />
                Sync Records
              </button>
              <button
                type="button"
                onClick={handleDisconnect}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/25 hover:bg-rose-500/20 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Disconnect
              </button>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25">
              <AlertCircle className="w-3.5 h-3.5" />
              Disconnected
            </span>
          )}
        </div>
      </div>

      {/* Error & Notice Banners */}
      {errorMsg && (
        <div className="mt-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold">Salesforce Connection / API Error:</strong> {errorMsg}
          </div>
        </div>
      )}

      {saveNotice && (
        <div className="mt-4 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs text-sky-700 dark:text-sky-300 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{saveNotice}</span>
        </div>
      )}

      {/* Disconnected: Guided OAuth Connection Screen */}
      {!status.connected ? (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 p-4 rounded-xl bg-slate-100/80 dark:bg-navy-900/70 border border-slate-200/80 dark:border-slate-800 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-slate-900 dark:text-white">
              <Shield className="w-4 h-4 text-sky-500" />
              OAuth Setup Guide (Contacts &amp; Leads Only)
            </div>
            <ol className="list-decimal pl-4 space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                In Salesforce Setup, open <strong>App Manager</strong> → <strong>New Connected App</strong> (or External Client App) and enable <strong>OAuth Settings</strong>.
              </li>
              <li>
                Add this exact Callback URL:
                <div className="mt-1 flex items-center gap-1.5">
                  <code className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px] break-all">
                    {status.redirectUri}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyRedirectUri}
                    className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:text-sky-500 transition"
                    title="Copy Callback URL"
                  >
                    {copiedUri ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </li>
              <li>
                Select OAuth Scope <strong>Manage user data via APIs (api)</strong> and enable <strong>Require Proof Key for Code Exchange (PKCE)</strong>.
              </li>
              <li>
                If your Connected App requires a Consumer Secret, add <code className="font-mono">SALESFORCE_CLIENT_SECRET</code> to <code className="font-mono">.env</code> on the server (never in frontend code).
              </li>
            </ol>
          </div>

          <form onSubmit={handleConnectOAuth} className="lg:col-span-3 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Salesforce Login URL
                </label>
                <input
                  type="url"
                  required
                  value={loginUrl}
                  onChange={(e) => setLoginUrl(e.target.value)}
                  placeholder="https://login.salesforce.com"
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <div className="flex gap-2 mt-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setLoginUrl('https://login.salesforce.com')}
                    className="text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Production
                  </button>
                  <span className="text-slate-400">·</span>
                  <button
                    type="button"
                    onClick={() => setLoginUrl('https://test.salesforce.com')}
                    className="text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Sandbox
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Connected App Consumer Key (Client ID)
                </label>
                {status.hasServerClientId ? (
                  <div className="px-3.5 py-2 rounded-xl text-sm bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono">
                    Server .env ({status.serverClientIdPreview})
                  </div>
                ) : (
                  <input
                    type="text"
                    required
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    placeholder="3MVG9..."
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Requested OAuth Scope: <strong className="font-mono text-slate-700 dark:text-slate-200">api</strong> · Server-enforced objects: <strong>Contact, Lead</strong>
              </span>
              <button
                type="submit"
                disabled={isConnecting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-glowBlue transition disabled:opacity-60"
              >
                <Cloud className="w-4 h-4" />
                {isConnecting ? 'Redirecting to Salesforce...' : 'Connect Salesforce Org (OAuth)'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Connected: Real Contacts & Leads + LinkedIn Profile Links */
        <div className="mt-5 space-y-4">
          {/* Field Discovery & Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-800">
                <Users className="w-3.5 h-3.5 text-sky-500" />
                <strong>{counts.contacts}</strong> Contacts · <strong>{counts.leads}</strong> Leads
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-800 text-[11px]">
                Contact Field:{' '}
                <strong className="font-mono text-sky-600 dark:text-sky-400">
                  {status.fieldMetadata?.Contact?.apiName || 'None detected'}
                </strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-800 text-[11px]">
                Lead Field:{' '}
                <strong className="font-mono text-purple-600 dark:text-purple-400">
                  {status.fieldMetadata?.Lead?.apiName || 'None detected'}
                </strong>
              </span>
            </div>

            <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-navy-900/80 border border-slate-300/60 dark:border-slate-700/70">
              {['All', 'Contact', 'Lead'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setObjectFilter(tab)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    objectFilter === tab
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab === 'All' ? `All (${counts.total})` : `${tab}s`}
                </button>
              ))}
            </div>
          </div>

          {isLoadingRecords ? (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              Loading real Contacts &amp; Leads from Salesforce...
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="py-10 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
              No matching Contact or Lead records returned from your Salesforce org.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 pr-3">Person &amp; LinkedIn</th>
                    <th className="py-2.5 pr-3">Type</th>
                    <th className="py-2.5 pr-3">Title / Account or Company</th>
                    <th className="py-2.5 pr-3">Email</th>
                    <th className="py-2.5 pr-3">LinkedIn Profile URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                  {filteredRecords.map((rec) => {
                    const rowKey = `${rec.objectType}:${rec.id}`;
                    const isEditing = editingKey === rowKey;
                    return (
                      <tr key={rowKey} className="hover:bg-blue-500/5 transition">
                        <td className="py-3 pr-3">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {rec.name}
                            </span>
                            {rec.linkedinUrl && (
                              <a
                                href={rec.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Open ${rec.name} on LinkedIn`}
                                aria-label={`Open ${rec.name} on LinkedIn`}
                                className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0A66C2]/15 text-[#0A66C2] dark:text-sky-400 hover:bg-[#0A66C2] hover:text-white transition"
                              >
                                <Linkedin className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              rec.objectType === 'Contact'
                                ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                                : 'bg-purple-500/15 text-purple-600 dark:text-purple-300'
                            }`}
                          >
                            {rec.objectType}
                          </span>
                        </td>
                        <td className="py-3 pr-3">
                          <div className="text-slate-800 dark:text-slate-200">{rec.title || '—'}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {rec.companyOrAccount || '—'}
                          </div>
                        </td>
                        <td className="py-3 pr-3 font-mono text-slate-600 dark:text-slate-300">
                          {rec.email || '—'}
                        </td>
                        <td className="py-3 pr-3">
                          {isEditing ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="url"
                                value={editUrlValue}
                                onChange={(e) => setEditUrlValue(e.target.value)}
                                placeholder="https://www.linkedin.com/in/..."
                                className="px-2.5 py-1 rounded-lg text-xs bg-white dark:bg-navy-900 border border-blue-500/50 text-slate-900 dark:text-white w-56 focus:outline-none"
                              />
                              <button
                                type="button"
                                disabled={isSavingEdit}
                                onClick={() => saveLinkedInUrl(rec)}
                                className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition"
                                title="Save"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={cancelEditing}
                                className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
                                title="Cancel"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              {rec.linkedinUrl ? (
                                <a
                                  href={rec.linkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline font-mono truncate max-w-[210px]"
                                >
                                  <span>{rec.linkedinUrl}</span>
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ) : (
                                <span
                                  className="text-slate-500 dark:text-slate-400 italic text-[11px]"
                                  title={rec.linkedinDiagnostic || 'LinkedIn URL unavailable'}
                                >
                                  {rec.linkedinDiagnostic || 'Not set in Salesforce'}
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => startEditing(rec)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-500 transition"
                              >
                                <Pencil className="w-3 h-3" />
                                {rec.linkedinUrl ? 'Edit' : 'Add'}
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
