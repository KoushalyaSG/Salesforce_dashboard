import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAuthorizeUrl,
  createPkcePair,
  findLinkedInFieldFromDescribe,
  normalizeSalesforceRecord,
  validateLinkedInUrl,
  validateSalesforceLoginUrl
} from '../server/salesforceService.js';

test('validateSalesforceLoginUrl accepts official Salesforce HTTPS domains and rejects non-Salesforce hosts', () => {
  assert.equal(validateSalesforceLoginUrl('https://login.salesforce.com/'), 'https://login.salesforce.com');
  assert.equal(validateSalesforceLoginUrl('https://test.salesforce.com'), 'https://test.salesforce.com');
  assert.equal(
    validateSalesforceLoginUrl('https://acme.my.salesforce.com/services'),
    'https://acme.my.salesforce.com'
  );
  assert.throws(() => validateSalesforceLoginUrl('http://login.salesforce.com'), /HTTPS/);
  assert.throws(() => validateSalesforceLoginUrl('https://evil.example.com'), /salesforce\.com/);
});

test('createPkcePair generates distinct verifier, S256 challenge, and state', () => {
  const pair = createPkcePair();
  assert.ok(pair.codeVerifier.length >= 43);
  assert.ok(pair.codeChallenge.length >= 43);
  assert.notEqual(pair.codeVerifier, pair.codeChallenge);
  assert.equal(pair.state.length, 48);
});

test('buildAuthorizeUrl requests minimal api scope with PKCE S256', () => {
  const url = new URL(
    buildAuthorizeUrl({
      loginUrl: 'https://login.salesforce.com',
      clientId: '3MVG9TestConsumerKey',
      redirectUri: 'http://localhost:5173/api/salesforce/oauth/callback',
      state: 'abc123',
      codeChallenge: 'xyzChallenge'
    })
  );
  assert.equal(url.searchParams.get('response_type'), 'code');
  assert.equal(url.searchParams.get('scope'), 'api');
  assert.equal(url.searchParams.get('code_challenge_method'), 'S256');
  assert.equal(url.searchParams.get('client_id'), '3MVG9TestConsumerKey');
});

test('findLinkedInFieldFromDescribe detects custom LinkedIn_URL__c or fuzzy LinkedIn fields', () => {
  const customField = findLinkedInFieldFromDescribe({
    fields: [
      { name: 'Email', label: 'Email', type: 'email', custom: false, updateable: true },
      { name: 'LinkedIn_URL__c', label: 'LinkedIn URL', type: 'url', custom: true, updateable: true }
    ]
  });
  assert.deepEqual(customField, {
    apiName: 'LinkedIn_URL__c',
    label: 'LinkedIn URL',
    type: 'url',
    isCustom: true,
    updateable: true
  });

  const missing = findLinkedInFieldFromDescribe({
    fields: [{ name: 'Website', label: 'Website', type: 'url', custom: false, updateable: true }]
  });
  assert.equal(missing, null);
});

test('validateLinkedInUrl enforces linkedin.com domain and allows clearing', () => {
  assert.equal(
    validateLinkedInUrl('https://www.linkedin.com/in/satyanadella'),
    'https://www.linkedin.com/in/satyanadella'
  );
  assert.equal(validateLinkedInUrl(''), '');
  assert.throws(() => validateLinkedInUrl('https://example.com/profile'), /linkedin\.com/);
});

test('normalizeSalesforceRecord preserves verified URL and never invents missing URLs', () => {
  const fieldMeta = { apiName: 'LinkedIn_URL__c', isCustom: true, updateable: true };
  const withUrl = normalizeSalesforceRecord(
    'Contact',
    {
      Id: '003000000000001AAA',
      Name: 'Jane Doe',
      Title: 'VP Finance',
      Account: { Name: 'Acme Corp' },
      LinkedIn_URL__c: 'https://www.linkedin.com/in/janedoe'
    },
    fieldMeta
  );
  assert.equal(withUrl.linkedinUrl, 'https://www.linkedin.com/in/janedoe');
  assert.equal(withUrl.linkedinStatus, 'verified_salesforce');

  const withoutUrl = normalizeSalesforceRecord(
    'Lead',
    { Id: '00Q000000000002AAA', Name: 'John Smith', Company: 'Beta Inc', Status: 'Open' },
    null
  );
  assert.equal(withoutUrl.linkedinUrl, null);
  assert.equal(withoutUrl.linkedinStatus, 'missing_field');
});
