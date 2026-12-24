const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const exists = file => fs.existsSync(path.join(root, file));

const required = [
  'billing-worker/src/feedback-api.js',
  'billing-worker/src/production-feedback-entry.js',
  'billing-worker/src/production-content-entry-r529.js',
  'billing-worker/src/production-content-entry.js',
  'billing-worker/src/production-content-entry-r369-base.js',
  'billing-worker/src/production-content-base.js',
  'billing-worker/wrangler.jsonc',
  'billing-worker/license-migrations/0002_user_feedback.sql',
  'docs/scifi-ui/scripts/formatx-feedback.js',
  'docs/scifi-ui/styles/formatx-feedback.css',
  'docs/scifi-ui/styles/formatx-feedback-public.css',
  'docs/scifi-ui/technical-report.html',
  'docs/scifi-ui/reports/formatx-technical-evidence-report.md',
  'docs/sitemap.xml',
];
required.forEach(file => assert.ok(exists(file), `Missing public evidence file: ${file}`));

const workerConfig = read('billing-worker/wrangler.jsonc');
const activeEntry = read('billing-worker/src/production-content-entry-r529.js');
const contentEntry = read('billing-worker/src/production-content-entry.js');
const routingEntry = read('billing-worker/src/production-content-entry-r369-base.js');
const contentBase = read('billing-worker/src/production-content-base.js');
const feedbackApi = read('billing-worker/src/feedback-api.js');
const feedbackUi = read('docs/scifi-ui/scripts/formatx-feedback.js');
const feedbackCss = read('docs/scifi-ui/styles/formatx-feedback.css');
const feedbackPublicCss = read('docs/scifi-ui/styles/formatx-feedback-public.css');
const migration = read('billing-worker/license-migrations/0002_user_feedback.sql');
const report = read('docs/scifi-ui/technical-report.html');
const reportDownload = read('docs/scifi-ui/reports/formatx-technical-evidence-report.md');
const sitemap = read('docs/sitemap.xml');
const summaryStart = feedbackApi.indexOf('async function feedbackSummary');
const summaryEnd = feedbackApi.indexOf('async function submitFeedback');
const publicSummary = summaryStart >= 0 && summaryEnd > summaryStart ? feedbackApi.slice(summaryStart, summaryEnd) : '';

assert.match(workerConfig, /"main": "src\/production-content-entry-r529\.js"/, 'Wrangler is not using the current production wrapper');
assert.match(activeEntry, /import canonicalProduction from ['"]\.\/production-content-entry\.js['"];/, 'R529 wrapper is not delegating to the canonical production entry');
assert.match(contentEntry, /import productionBase from ['"]\.\/production-content-entry-r369-base\.js['"];/, 'canonical production entry is not delegating to the routing base');
assert.match(routingEntry, /import contentPipeline from ['"]\.\/production-content-base\.js['"];/, 'routing base is not delegating to the public content pipeline');
assert.match(contentBase, /import baseWorker from ['"]\.\/production-feedback-entry\.js['"];/, 'production feedback wrapper is not active in the content pipeline');
assert.match(contentBase, /id=\"live-os-overview\"/, 'static indexable Live OS section missing');
assert.match(contentBase, /itemtype=\"https:\/\/schema\.org\/SoftwareApplication\"/, 'SoftwareApplication microdata missing');
assert.match(contentBase, /data-fx-live-os-cta/, 'primary Live OS CTA missing');
assert.match(contentBase, /id=\"user-feedback\"/, 'homepage user feedback form missing');
assert.match(contentBase, /data-fx-feedback-summary/, 'approved feedback summary missing');
assert.match(contentBase, /fx-noscript-proof/, 'noscript evidence fallback missing');
assert.match(contentBase, /technical-report\.html/, 'technical report link missing');
assert.match(contentBase, /Felhasználói értékelés és visszajelzés/, 'privacy disclosure injection missing');

assert.match(publicSummary, /WHERE status = 'approved'/, 'public average must use approved feedback only');
assert.match(publicSummary, /publish_permission = 1/, 'public text must require explicit publication permission');
assert.match(publicSummary, /SELECT overall, comment, display_name, locale, approved_at/, 'approved public review projection missing');
assert.doesNotMatch(publicSummary, /contact_email|ip_hash|user_agent|moderation_note|consent_version/, 'public feedback summary exposes private data');
assert.match(feedbackApi, /'pending'/, 'new feedback must start as pending moderation');
assert.match(feedbackApi, /privacy_consent/, 'privacy consent validation missing');
assert.match(feedbackApi, /PUBLIC_API_RATE_LIMIT/, 'public API rate limiting missing');
assert.match(feedbackApi, /hashRequestIdentity/, 'raw network identifier must not be stored');
assert.match(feedbackApi, /explicit publication permission/, 'summary privacy/publication disclosure missing');
assert.doesNotMatch(feedbackApi, /CF-Connecting-IP[^\n]+INSERT/, 'raw IP must not be inserted');

assert.match(migration, /CREATE TABLE IF NOT EXISTS user_feedback/, 'feedback table migration missing');
assert.match(migration, /CHECK \(status IN \('pending', 'approved', 'rejected'\)\)/, 'feedback moderation status constraint missing');
assert.match(migration, /contact_email TEXT/, 'optional contact field missing');
assert.match(migration, /publish_permission/, 'publication permission field missing');

assert.match(feedbackUi, /\/api\/feedback\/summary/, 'feedback summary endpoint not used');
assert.match(feedbackUi, /method: 'POST'/, 'feedback submission POST missing');
assert.match(feedbackUi, /pending moderation|moderálásra vár/, 'moderation messaging missing');
assert.match(feedbackUi, /data-fx-live-os-launcher/, 'Live OS CTA integration missing');
assert.match(feedbackUi, /renderPublicReviews/, 'approved comments are not rendered publicly');
assert.match(feedbackUi, /paragraph\.textContent/, 'approved comments must use safe text rendering');
assert.match(feedbackUi, /rootMargin: '800px 0px'/, 'feedback work must be deferred until close to the viewport');
assert.match(feedbackCss, /\.fx-rating-stars/, 'star rating styling missing');
assert.match(feedbackCss, /prefers-reduced-motion/, 'reduced-motion feedback styling missing');
assert.match(feedbackPublicCss, /\.fx-feedback-public-card/, 'approved review card styling missing');
assert.match(feedbackPublicCss, /contain: layout paint style/, 'approved review rendering containment missing');

assert.match(report, /Desktop és mobil minőségkapuk/, 'current technical quality-gate section missing');
assert.match(report, /No independent professional review has been published|Nincs publikált független szakmai teszt/, 'honest external evidence gap missing');
assert.match(report, /class="fx-evidence-card fx-evidence-gap"[\s\S]*07 \/ EXTERNAL[\s\S]*External evidence and remaining gaps/, 'current external evidence-gap section missing');
assert.match(report, /Seamless-v7 natív folytonos görgetés/, 'current continuous-scroll evidence section missing');
assert.match(reportDownload, /Lighthouse Performance: \*\*100\*\*/, 'downloadable report gate missing');
assert.match(reportDownload, /Moderált felhasználói értékelés/, 'downloadable feedback moderation report missing');
assert.match(reportDownload, /60 vagy 120 FPS field eredmény nem garantálható minden eszközre/, 'non-guaranteed field FPS disclosure missing');
assert.match(sitemap, /technical-report\.html/, 'technical report is absent from sitemap');

(async () => {
  const moduleUrl = pathToFileURL(path.join(root, 'billing-worker/src/feedback-api.js')).href;
  const { validateFeedbackPayload } = await import(moduleUrl);

  const valid = validateFeedbackPayload({
    overall: 5,
    usability: 4,
    performance: 4,
    design: 5,
    features: 4,
    comment: 'Valódi tesztvisszajelzés.',
    contact_email: 'user@example.com',
    privacy_consent: true,
  });
  assert.equal(valid.ok, true, JSON.stringify(valid.errors));

  const invalid = validateFeedbackPayload({
    overall: 9,
    usability: 0,
    performance: 3.5,
    design: 5,
    features: 4,
    contact_email: 'invalid',
    privacy_consent: false,
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.overall);
  assert.ok(invalid.errors.usability);
  assert.ok(invalid.errors.performance);
  assert.ok(invalid.errors.contact_email);
  assert.ok(invalid.errors.privacy_consent);

  const vm=require('node:vm'),crypto=require('node:crypto');
  const contentSource=read('docs/scifi-ui/scripts/formatx-content-standard.js'),trustSource=read('docs/scifi-ui/scripts/formatx-organism-trust.js');
  const hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12);assert.ok(contentBase.includes('r2884-'+hash(contentSource)));assert.ok(contentBase.includes('r2884-'+hash(trustSource)));
  const from=contentSource.indexOf('  const evidencePaths ='),to=contentSource.indexOf('  async function loadData()',from);assert.ok(from>=0&&to>from);const excerpt=contentSource.slice(from,to);
  const status='/scifi-ui/data/platform-status.json',tests='/scifi-ui/data/test-matrix.json',issues='/scifi-ui/data/known-issues.json',release='/scifi-ui/data/current-release.json';
  const calls=[],pending=[],ROOT={dataset:{fxUnifiedMagPolicy:'r2800'}},URLS={status,tests,issues};
  vm.runInNewContext(excerpt,{ROOT,URLS,location:{pathname:'/'},fetch:(url,opts)=>{calls.push({url,cache:opts.cache,credentials:opts.credentials});return new Promise(r=>pending.push(r));},Map,Set,Promise,Error,JSON});
  const shared=ROOT.__FORMATX_PUBLIC_EVIDENCE_READ_R2884__;assert.equal(typeof shared,'function');let p=shared(status),q=shared(status);assert.equal(calls.length,1);assert.deepEqual(calls[0],{url:status,cache:'no-store',credentials:'same-origin'});
  pending.shift()({ok:true,status:200,text:async()=>'{"a":[1],"n":-0}'});let [u,v]=await Promise.all([p,q]);assert.ok(Object.is(u.n,-0)&&Object.is(v.n,-0));u.a.push(2);assert.deepEqual(v.a,[1]);assert.notEqual(u,v);
  let r=shared(status);assert.equal(calls.length,2,'no settled cache retained');pending.shift()({ok:true,status:200,text:async()=>'{"updated":true}'});assert.deepEqual(await r,{updated:true});
  let x=shared(issues),y=shared(issues);assert.equal(calls.length,3);pending.shift()({ok:false,status:503,text:async()=>''});let bad=await Promise.allSettled([x,y]);assert.ok(bad.every(z=>z.status==='rejected'&&String(z.reason).includes('503')));
  let retry=shared(issues);assert.equal(calls.length,4);pending.shift()({ok:true,status:200,text:async()=>'{"retry":true}'});assert.deepEqual(await retry,{retry:true});await assert.rejects(shared(release),/unsupported evidence URL/);assert.equal(calls.length,4,'release untouched');assert.ok(trustSource.includes("u!==URLS[1]&&typeof shared==='function'"));
  const old={dataset:{}};vm.runInNewContext(excerpt,{ROOT:old,URLS,location:{pathname:'/scifi-ui/license.html'},fetch:()=>{throw Error('not called')},Map,Set,Promise,Error,JSON});assert.equal(old.__FORMATX_PUBLIC_EVIDENCE_READ_R2884__,undefined);
  console.log('PUBLIC_EVIDENCE_CONCURRENT_ONLY_PASS same request options, independent parsed values incl -0, later fresh, failure+retry, excluded release, legacy page unchanged');
  console.log('FormatX public evidence, lazy feedback and consent-gated public comment validation passed through the current production content pipeline.');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
