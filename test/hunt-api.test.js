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

test('staging demo uses the in-memory cache with all twenty dragons and fake rewards (ADR 0022)', async () => {
  const {demoMode}=require('../easter-hunt/rules');
  assert.equal(demoMode({VERCEL_ENV:'production'}),false);
  assert.equal(demoMode({VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'feature'}),false);
  assert.equal(demoMode({}),false);
  assert.equal(demoMode({VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'main'}),require('../easter-hunt/config').stagingDemo===true);
  if(require('../easter-hunt/config').stagingDemo!==true)return;
  const keys=['VERCEL_ENV','VERCEL_GIT_COMMIT_REF','RRHS_STAGING_PASSWORD','RRHS_STAGING_SESSION_SECRET','RRHS_HUNT_DATABASE_URL'];
  const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  // No database: the demo must answer without Neon.
  Object.assign(process.env,{VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'main',RRHS_STAGING_PASSWORD:'fixture-password-1',RRHS_STAGING_SESSION_SECRET:'test-staging-secret-'.repeat(3)});
  delete process.env.RRHS_HUNT_DATABASE_URL;
  const handler=require('../api/v1/easter-hunt');
  const headers={authorization:'Bearer '+require('../api/_lib/staging-auth.cjs').sign()};
  const response=()=>({setHeader(){},end(value){this.body=JSON.parse(value);}});
  const call=async request=>{const r=response();await handler({headers,url:'/api/v1/easter-hunt',...request},r);return r;};
  try {
    const before=await call({method:'GET'});
    assert.equal(before.statusCode,200);
    assert.equal(before.body.mode,'demo');
    assert.equal(before.body.status,'active');
    assert.equal(before.body.eggs.filter(e=>e.available).length,20);
    const claim=await call({method:'POST',body:{action:'claim',studentId:'s100001',eggId:'faq',idempotencyKey:require('node:crypto').randomUUID()}});
    assert.equal(claim.statusCode,200);
    assert.equal(claim.body.mode,'demo');
    assert.equal(claim.body.couponStatus,'not_created');
    const after=await call({method:'GET'});
    assert.equal(after.body.eggs.find(e=>e.id==='faq').found,true);
    const reset=await call({method:'POST',body:{action:'demo-reset'}});
    assert.equal(reset.body.eggs.filter(e=>e.available).length,20);
    assert.notEqual(reset.body.scope,before.body.scope);
    const signedOut=response();
    await handler({method:'GET',headers:{},url:'/api/v1/easter-hunt'},signedOut);
    assert.equal(signedOut.statusCode,401);
  } finally {
    for(const k of keys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}
  }
});
