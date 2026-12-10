import http from 'node:http';
import crypto from 'node:crypto';
import { loadServerEnv } from './envLoader.js';
import {
  ALLOWED_SOBJECTS,
  SALESFORCE_API_VERSION,
  buildAuthorizeUrl,
  createPkcePair,
  findAllLinkedInFieldsFromDescribe,
  normalizeSalesforceRecord,
  salesforceApiFetch,
  validateLinkedInUrl,
  validateSalesforceLoginUrl
} from './salesforceService.js';

loadServerEnv();

const PORT = Number(process.env.PORT || 3001);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const DEFAULT_LOGIN_URL = process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com';
const DEFAULT_REDIRECT_URI =
  process.env.SALESFORCE_REDIRECT_URI || `${FRONTEND_URL}/api/salesforce/oauth/callback`;

// In-memory server-side session & pending PKCE stores (never exposed to browser JS)
const sessions = new Map();
const pendingAuth = new Map();

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const result = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      result[k] = decodeURIComponent(v);
    }
  }
  return result;
}

function getOrCreateSession(req, res) {
  const cookies = parseCookies(req);
  let sid = cookies.sf_sid;
  if (!sid || !sessions.has(sid)) {
    sid = crypto.randomBytes(24).toString('hex');
    sessions.set(sid, {
      connected: false,
      loginUrl: DEFAULT_LOGIN_URL,
      instanceUrl: null,
      accessToken: null,
      refreshToken: null,
      clientId: null,
      scope: null,
      lastError: null,
      lastSyncedAt: null,
      fieldMetadata: { Contact: null, Lead: null },
      localLinkedInOverrides: {}
    });
    res.setHeader('Set-Cookie', `sf_sid=${sid}; HttpOnly; SameSite=Lax; Path=/`);
  }
  return { sid, session: sessions.get(sid) };
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  return JSON.parse(raw);
}

function maskClientId(id) {
  if (!id || id.length < 10) return id ? 'Configured' : null;
  return `${id.slice(0, 6)}...${id.slice(-4)}`;
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = reqUrl.pathname;
    const { sid, session } = getOrCreateSession(req, res);

    // 1. Status endpoint (never returns tokens or client_secret)
    if (req.method === 'GET' && pathname === '/api/salesforce/status') {
      const serverClientId = process.env.SALESFORCE_CLIENT_ID || '';
      const hasServerSecret = Boolean(process.env.SALESFORCE_CLIENT_SECRET);
      return sendJson(res, 200, {
        connected: Boolean(session.connected && session.accessToken && session.instanceUrl),
        loginUrl: session.loginUrl || DEFAULT_LOGIN_URL,
        instanceUrl: session.instanceUrl,
        redirectUri: DEFAULT_REDIRECT_URI,
        hasServerClientId: Boolean(serverClientId),
        serverClientIdPreview: maskClientId(serverClientId),
        hasServerClientSecret: hasServerSecret,
        scope: session.scope || 'api (Contacts & Leads only)',
        lastSyncedAt: session.lastSyncedAt,
        lastError: session.lastError,
        fieldMetadata: session.fieldMetadata
      });
    }

    // 2. Start OAuth 2.0 PKCE flow
    if (req.method === 'POST' && pathname === '/api/salesforce/oauth/start') {
      const body = await readJsonBody(req);
      const loginUrl = validateSalesforceLoginUrl(body.loginUrl || DEFAULT_LOGIN_URL);
      const clientId = (process.env.SALESFORCE_CLIENT_ID || body.clientId || '').trim();
      if (!clientId) {
        return sendJson(res, 400, {
          error: 'Connected App Consumer Key (client_id) is required. Set SALESFORCE_CLIENT_ID in .env or enter it in the connection form.'
        });
      }

      const { codeVerifier, codeChallenge, state } = createPkcePair();
      pendingAuth.set(state, {
        sid,
        loginUrl,
        clientId,
        codeVerifier,
        redirectUri: DEFAULT_REDIRECT_URI,
        createdAt: Date.now()
      });

      const authorizeUrl = buildAuthorizeUrl({
        loginUrl,
        clientId,
        redirectUri: DEFAULT_REDIRECT_URI,
        state,
        codeChallenge
      });

      session.loginUrl = loginUrl;
      session.lastError = null;
      return sendJson(res, 200, { authorizeUrl });
    }

    // 3. OAuth 2.0 Callback
    if (req.method === 'GET' && pathname === '/api/salesforce/oauth/callback') {
      const sfError = reqUrl.searchParams.get('error');
      const sfErrorDesc = reqUrl.searchParams.get('error_description');
      const code = reqUrl.searchParams.get('code');
      const state = reqUrl.searchParams.get('state');

      if (sfError) {
        session.connected = false;
        session.lastError = `${sfError}: ${sfErrorDesc || 'Authorization denied.'}`;
        res.writeHead(302, { Location: `${FRONTEND_URL}/#crm` });
        return res.end();
      }

      const pending = state ? pendingAuth.get(state) : null;
      if (!pending || !code) {
        session.connected = false;
        session.lastError = 'Invalid or expired OAuth state. Please try connecting again.';
        res.writeHead(302, { Location: `${FRONTEND_URL}/#crm` });
        return res.end();
      }
      pendingAuth.delete(state);

      const targetSession = sessions.get(pending.sid) || session;
      const params = new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        client_id: pending.clientId,
        redirect_uri: pending.redirectUri,
        code_verifier: pending.codeVerifier
      });

      // Server-side secret only (never exposed to frontend)
      if (process.env.SALESFORCE_CLIENT_SECRET) {
        params.set('client_secret', process.env.SALESFORCE_CLIENT_SECRET);
      }

      const tokenRes = await fetch(`${pending.loginUrl}/services/oauth2/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      });

      const tokenJson = await tokenRes.json().catch(() => ({}));
      if (!tokenRes.ok || !tokenJson.access_token) {
        targetSession.connected = false;
        targetSession.lastError =
          tokenJson.error_description || tokenJson.error || 'Failed to exchange OAuth authorization code.';
        res.writeHead(302, { Location: `${FRONTEND_URL}/#crm` });
        return res.end();
      }

      targetSession.connected = true;
      targetSession.loginUrl = pending.loginUrl;
      targetSession.instanceUrl = tokenJson.instance_url;
      targetSession.accessToken = tokenJson.access_token;
      targetSession.refreshToken = tokenJson.refresh_token || null;
      targetSession.clientId = pending.clientId;
      targetSession.scope = tokenJson.scope || 'api';
      targetSession.lastError = null;
      targetSession.lastSyncedAt = new Date().toISOString();

      res.writeHead(302, { Location: `${FRONTEND_URL}/#crm` });
      return res.end();
    }

    // 4. Disconnect & revoke token
    if (req.method === 'POST' && pathname === '/api/salesforce/disconnect') {
      if (session.accessToken && session.loginUrl) {
        try {
          await fetch(`${session.loginUrl}/services/oauth2/revoke`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ token: session.accessToken }).toString()
          });
        } catch {
          // Best-effort revoke
        }
      }
      session.connected = false;
      session.accessToken = null;
      session.refreshToken = null;
      session.instanceUrl = null;
      session.lastError = null;
      session.fieldMetadata = { Contact: null, Lead: null };
      return sendJson(res, 200, { disconnected: true });
    }

    // 5. Fetch real Contacts & Leads + discover LinkedIn standard/custom fields
    if (req.method === 'GET' && pathname === '/api/salesforce/records') {
      if (!session.connected || !session.accessToken || !session.instanceUrl) {
        return sendJson(res, 401, {
          error: 'Not connected to Salesforce. Please authenticate with OAuth first.'
        });
      }

      const [contactDescribe, leadDescribe] = await Promise.all([
        salesforceApiFetch(
          session.instanceUrl,
          session.accessToken,
          `/services/data/${SALESFORCE_API_VERSION}/sobjects/Contact/describe`
        ),
        salesforceApiFetch(
          session.instanceUrl,
          session.accessToken,
          `/services/data/${SALESFORCE_API_VERSION}/sobjects/Lead/describe`
        )
      ]);

      const contactLinkedInFields = findAllLinkedInFieldsFromDescribe(contactDescribe);
      const leadLinkedInFields = findAllLinkedInFieldsFromDescribe(leadDescribe);
      session.fieldMetadata = {
        Contact: contactLinkedInFields[0] || null,
        Lead: leadLinkedInFields[0] || null,
        ContactAll: contactLinkedInFields,
        LeadAll: leadLinkedInFields
      };

      const contactFields = [
        'Id',
        'FirstName',
        'LastName',
        'Name',
        'Title',
        'Email',
        'Phone',
        'Account.Name',
        ...contactLinkedInFields.map((f) => f.apiName)
      ];
      const leadFields = [
        'Id',
        'FirstName',
        'LastName',
        'Name',
        'Title',
        'Email',
        'Phone',
        'Company',
        'Status',
        ...leadLinkedInFields.map((f) => f.apiName)
      ];

      const contactSoql = `SELECT ${contactFields.join(', ')} FROM Contact ORDER BY LastModifiedDate DESC LIMIT 50`;
      const leadSoql = `SELECT ${leadFields.join(', ')} FROM Lead ORDER BY LastModifiedDate DESC LIMIT 50`;

      const [contactQueryRes, leadQueryRes] = await Promise.all([
        salesforceApiFetch(
          session.instanceUrl,
          session.accessToken,
          `/services/data/${SALESFORCE_API_VERSION}/query?q=${encodeURIComponent(contactSoql)}`
        ),
        salesforceApiFetch(
          session.instanceUrl,
          session.accessToken,
          `/services/data/${SALESFORCE_API_VERSION}/query?q=${encodeURIComponent(leadSoql)}`
        )
      ]);

      const contacts = (contactQueryRes?.records || []).map((rec) =>
        normalizeSalesforceRecord(
          'Contact',
          rec,
          contactLinkedInFields,
          session.localLinkedInOverrides[`Contact:${rec.Id}`] ?? null
        )
      );
      const leads = (leadQueryRes?.records || []).map((rec) =>
        normalizeSalesforceRecord(
          'Lead',
          rec,
          leadLinkedInFields,
          session.localLinkedInOverrides[`Lead:${rec.Id}`] ?? null
        )
      );

      session.lastSyncedAt = new Date().toISOString();
      session.lastError = null;

      return sendJson(res, 200, {
        records: [...contacts, ...leads],
        counts: {
          contacts: contacts.length,
          leads: leads.length,
          total: contacts.length + leads.length
        },
        fieldMetadata: session.fieldMetadata,
        lastSyncedAt: session.lastSyncedAt
      });
    }

    // 6. Add or update LinkedIn URL for a Contact or Lead
    if (req.method === 'PATCH' && pathname === '/api/salesforce/records/linkedin') {
      if (!session.connected || !session.accessToken || !session.instanceUrl) {
        return sendJson(res, 401, { error: 'Not connected to Salesforce.' });
      }

      const body = await readJsonBody(req);
      const { objectType, recordId, linkedinUrl } = body;

      if (!ALLOWED_SOBJECTS.includes(objectType)) {
        return sendJson(res, 400, { error: 'Only Contact and Lead records are permitted.' });
      }
      if (!recordId || !/^[a-zA-Z0-9]{15,18}$/.test(recordId)) {
        return sendJson(res, 400, { error: 'Invalid Salesforce Record ID.' });
      }

      const validatedUrl = validateLinkedInUrl(linkedinUrl);
      const fieldMeta = session.fieldMetadata[objectType];

      if (fieldMeta && fieldMeta.updateable) {
        await salesforceApiFetch(
          session.instanceUrl,
          session.accessToken,
          `/services/data/${SALESFORCE_API_VERSION}/sobjects/${objectType}/${recordId}`,
          {
            method: 'PATCH',
            body: JSON.stringify({ [fieldMeta.apiName]: validatedUrl || null })
          }
        );
        delete session.localLinkedInOverrides[`${objectType}:${recordId}`];
        return sendJson(res, 200, {
          savedInSalesforce: true,
          fieldApiName: fieldMeta.apiName,
          linkedinUrl: validatedUrl || null
        });
      }

      // No writable LinkedIn field in Salesforce org: save in session override & inform user
      session.localLinkedInOverrides[`${objectType}:${recordId}`] = validatedUrl;
      return sendJson(res, 200, {
        savedInSalesforce: false,
        fieldApiName: null,
        linkedinUrl: validatedUrl || null,
        note: `No writable LinkedIn field found on ${objectType} in your Salesforce org. Saved in session; create custom URL field LinkedIn_URL__c in Salesforce to persist to CRM.`
      });
    }

    return sendJson(res, 404, { error: 'Endpoint not found.' });
  } catch (err) {
    return sendJson(res, err.status || 500, {
      error: err.message || 'Unexpected Salesforce server error.'
    });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Salesforce OAuth & REST proxy listening on http://127.0.0.1:${PORT}`);
});
