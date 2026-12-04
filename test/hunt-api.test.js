'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {huntEnabled,settings}=require('../easter-hunt/rules');

test('dragon promotion is enabled only on staging and in local development', () => {
  assert.equal(huntEnabled({VERCEL_ENV:'production'}),false);
  assert.equal(huntEnabled({VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'main'}),true);
  assert.equal(huntEnabled({VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'feature'}),false);
  assert.equal(huntEnabled({}),true);
  assert.equal(settings({VERCEL_ENV:'production',RRHS_HUNT_PROMO_ID:'test'}).enabled,false);
});

test('production hunt API reports disabled and refuses claims', async () => {
  const handler=require('../api/v1/easter-hunt');
  const previous=process.env.VERCEL_ENV;
  process.env.VERCEL_ENV='production';
  const response=()=>({setHeader(){},end(value){this.body=JSON.parse(value);}});
  try {
    const available=response();
    await handler({method:'GET',headers:{},url:'/api/v1/easter-hunt'},available);
    assert.equal(available.statusCode,200);
    assert.equal(available.body.status,'disabled');
    const claim=response();
    await handler({method:'POST',headers:{},body:{action:'claim'}},claim);
    assert.equal(claim.statusCode,503);
  } finally {
    if(previous===undefined)delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV=previous;
  }
});

test('school-origin preflight succeeds without sending mail and errors retain readable CORS headers', async () => {
  const handler = require('../api/v1/easter-hunt');
  const response = () => ({ headers: {}, setHeader(key, value) { this.headers[key] = value; }, end(value) { this.body = value; } });
  const origin = 'https://rrhscoop.roundrockisd.org';
  const preflight = response();
  await handler({ method: 'OPTIONS', headers: { origin, 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type' } }, preflight);
  assert.equal(preflight.statusCode, 204);
  assert.equal(preflight.body, undefined);
  assert.equal(preflight.headers['Access-Control-Allow-Origin'], origin);
  assert.match(preflight.headers['Access-Control-Allow-Methods'], /POST/);
  assert.equal(preflight.headers['Access-Control-Allow-Headers'], 'Content-Type, Authorization');
  const invalid = response();
  await handler({ method: 'POST', headers: { origin }, body: { action: 'claim' } }, invalid);
  assert.ok([400, 503].includes(invalid.statusCode));
  assert.equal(invalid.headers['Access-Control-Allow-Origin'], origin);
  const rejected = response();
  await handler({ method: 'OPTIONS', headers: { origin: 'https://untrusted.example' } }, rejected);
  assert.equal(rejected.statusCode, 403);
  assert.equal(rejected.headers['Access-Control-Allow-Origin'], undefined);
});
test('Apps Script text avoids emoji, which GmailApp garbles in subject lines', () => {
  const source = require('node:fs').readFileSync(require.resolve('../apps-script/teacher-preorder-verification.gs'), 'utf8');
  assert.equal([...source].filter(ch => ch.codePointAt(0) > 0xffff).join(''), '');
});
