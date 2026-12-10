import crypto from 'node:crypto';

export const ALLOWED_SOBJECTS = ['Contact', 'Lead'];
export const SALESFORCE_API_VERSION = process.env.SALESFORCE_API_VERSION || 'v61.0';

const PREFERRED_LINKEDIN_FIELD_NAMES = [
  'LinkedIn_URL__c',
  'LinkedIn__c',
  'LinkedIn_Profile__c',
  'LinkedInProfile__c',
  'LinkedIn_Url__c',
  'LinkedInProfileUrl',
  'LinkedIn'
];

/**
 * Validates that a Salesforce Login URL is strictly HTTPS on a legitimate Salesforce domain.
 */
export function validateSalesforceLoginUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    throw new Error('Salesforce Login URL is required.');
  }
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Invalid Salesforce Login URL format.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Salesforce Login URL must use HTTPS.');
  }
  const host = parsed.hostname.toLowerCase();
  const isAllowedHost =
    host === 'login.salesforce.com' ||
    host === 'test.salesforce.com' ||
    host.endsWith('.salesforce.com') ||
    host.endsWith('.force.com');
  if (!isAllowedHost) {
    throw new Error('Login URL must be a valid *.salesforce.com or *.force.com domain.');
  }
  return `${parsed.protocol}//${parsed.host}`;
}

/**
 * Generates PKCE code_verifier and S256 code_challenge + CSRF state.
 */
export function createPkcePair() {
  const codeVerifier = crypto.randomBytes(48).toString('base64url');
  const codeChallenge = crypto
    .createHash('sha256')
    .update(codeVerifier)
    .digest('base64url');
  const state = crypto.randomBytes(24).toString('hex');
  return { codeVerifier, codeChallenge, state };
}

/**
 * Builds the Salesforce OAuth 2.0 Authorization URL requesting minimal `api` scope.
 */
export function buildAuthorizeUrl({ loginUrl, clientId, redirectUri, state, codeChallenge }) {
  const safeLoginUrl = validateSalesforceLoginUrl(loginUrl);
  if (!clientId || !clientId.trim()) {
    throw new Error('Salesforce Connected App Consumer Key (client_id) is required.');
  }
  const url = new URL(`${safeLoginUrl}/services/oauth2/authorize`);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', clientId.trim());
  url.searchParams.set('redirect_uri', redirectUri);
  // Least-privilege OAuth scope: `api` only (Contacts & Leads queried exclusively by server).
  url.searchParams.set('scope', 'api');
  url.searchParams.set('state', state);
  url.searchParams.set('code_challenge', codeChallenge);
  url.searchParams.set('code_challenge_method', 'S256');
  return url.toString();
}

/**
 * Validates LinkedIn profile URLs cleanly without inventing URLs.
 * Allows empty string (to clear) or a valid https://(www.)linkedin.com/(in|company|pub)/... URL.
 */
export function validateLinkedInUrl(rawUrl) {
  if (rawUrl === null || rawUrl === undefined) return '';
  const trimmed = String(rawUrl).trim();
  if (!trimmed) return '';

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Please enter a valid URL starting with https://www.linkedin.com/...');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('LinkedIn URL must start with https://');
  }

  const host = parsed.hostname.toLowerCase();
  if (host !== 'linkedin.com' && !host.endsWith('.linkedin.com')) {
    throw new Error('URL must point to linkedin.com (e.g., https://www.linkedin.com/in/username).');
  }

  return parsed.toString();
}

/**
 * Discovers ALL standard or custom LinkedIn URL fields from a Salesforce SObject Describe payload,
 * ordered by preference. Fields hidden by Field-Level Security are omitted by Salesforce Describe.
 */
export function findAllLinkedInFieldsFromDescribe(describePayload) {
  const fields = Array.isArray(describePayload?.fields) ? describePayload.fields : [];
  const textTypes = new Set(['url', 'string', 'textarea']);
  const found = [];
  const seen = new Set();

  for (const preferred of PREFERRED_LINKEDIN_FIELD_NAMES) {
    const match = fields.find(
      (f) => f.name?.toLowerCase() === preferred.toLowerCase() && textTypes.has(f.type)
    );
    if (match && !seen.has(match.name)) {
      seen.add(match.name);
      found.push({
        apiName: match.name,
        label: match.label,
        type: match.type,
        isCustom: Boolean(match.custom),
        updateable: Boolean(match.updateable)
      });
    }
  }

  for (const f of fields) {
    if (
      !seen.has(f.name) &&
      textTypes.has(f.type) &&
      (f.name?.toLowerCase().includes('linkedin') || f.label?.toLowerCase().includes('linkedin'))
    ) {
      seen.add(f.name);
      found.push({
        apiName: f.name,
        label: f.label,
        type: f.type,
        isCustom: Boolean(f.custom),
        updateable: Boolean(f.updateable)
      });
    }
  }

  return found;
}

export function findLinkedInFieldFromDescribe(describePayload) {
  return findAllLinkedInFieldsFromDescribe(describePayload)[0] || null;
}

/**
 * Normalizes a LinkedIn URL read from Salesforce (e.g. prepends https:// if missing).
 * Returns { url, invalid } without inventing any profile.
 */
export function normalizeExternalLinkedInUrl(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return { url: null, invalid: false };
  const trimmed = rawValue.trim();
  if (!trimmed) return { url: null, invalid: false };
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) {
      return { url: parsed.toString(), invalid: false };
    }
    return { url: null, invalid: true };
  } catch {
    return { url: null, invalid: true };
  }
}

/**
 * Normalizes a Salesforce Contact or Lead record into a safe UI shape with clear diagnostics.
 */
export function normalizeSalesforceRecord(sobject, rawRecord, linkedInFieldsOrSingle, localOverrideUrl = null) {
  const fieldsList = Array.isArray(linkedInFieldsOrSingle)
    ? linkedInFieldsOrSingle
    : linkedInFieldsOrSingle
      ? [linkedInFieldsOrSingle]
      : [];

  let matchedField = fieldsList[0] || null;
  let sfLinkedInUrl = null;
  let hasInvalidValue = false;

  for (const fieldMeta of fieldsList) {
    const rawVal = rawRecord[fieldMeta.apiName];
    if (rawVal && String(rawVal).trim()) {
      const normalized = normalizeExternalLinkedInUrl(String(rawVal));
      if (normalized.url) {
        matchedField = fieldMeta;
        sfLinkedInUrl = normalized.url;
        break;
      }
      if (normalized.invalid) {
        matchedField = fieldMeta;
        hasInvalidValue = true;
      }
    }
  }

  const fieldApiName = matchedField?.apiName || null;
  const effectiveLinkedIn = localOverrideUrl !== null ? localOverrideUrl : sfLinkedInUrl;

  let linkedInStatus = 'empty_value';
  let linkedinDiagnostic = fieldApiName
    ? `Field ${fieldApiName} exists in Salesforce, but is empty on this record.`
    : `No LinkedIn field (e.g. LinkedIn_URL__c) found on ${sobject} or hidden by Field-Level Security.`;

  if (!fieldApiName && !localOverrideUrl) {
    linkedInStatus = 'missing_field';
  } else if (hasInvalidValue && !effectiveLinkedIn) {
    linkedInStatus = 'invalid_value';
    linkedinDiagnostic = `Field ${fieldApiName} contains an invalid or non-LinkedIn URL.`;
  } else if (effectiveLinkedIn) {
    linkedInStatus =
      localOverrideUrl !== null && localOverrideUrl !== sfLinkedInUrl
        ? 'local_override'
        : 'verified_salesforce';
    linkedinDiagnostic = null;
  }

  return {
    id: rawRecord.Id,
    objectType: sobject,
    name: rawRecord.Name || [rawRecord.FirstName, rawRecord.LastName].filter(Boolean).join(' ') || 'Unnamed Record',
    title: rawRecord.Title || null,
    companyOrAccount:
      sobject === 'Contact'
        ? rawRecord.Account?.Name || null
        : rawRecord.Company || null,
    email: rawRecord.Email || null,
    phone: rawRecord.Phone || null,
    status: sobject === 'Lead' ? rawRecord.Status || null : null,
    linkedinUrl: effectiveLinkedIn || null,
    linkedinFieldApiName: fieldApiName,
    linkedinFieldIsCustom: Boolean(matchedField?.isCustom),
    linkedinFieldUpdateable: Boolean(matchedField?.updateable),
    linkedinStatus: linkedInStatus,
    linkedinDiagnostic
  };
}

/**
 * Executes an authenticated Salesforce REST request with clean error reporting.
 */
export async function salesforceApiFetch(instanceUrl, accessToken, apiPath, options = {}) {
  const url = `${instanceUrl}${apiPath}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  if (res.status === 204) return null;

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    const sfErr = Array.isArray(data) ? data[0] : data;
    const err = new Error(sfErr?.message || `Salesforce API error (${res.status})`);
    err.status = res.status;
    err.errorCode = sfErr?.errorCode || 'SALESFORCE_API_ERROR';
    throw err;
  }

  return data;
}
