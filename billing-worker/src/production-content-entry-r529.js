import canonicalProduction from './production-content-entry.js';
import {requireDownloadAccount} from './public-account.js';

/* FormatX R529 — direct canonical production ownership + R527 FCP preservation
   + R528 living-core/mobile first-paint closeout.

   Evidence:
   - R528 deploy 33931843758 was blocked before deployment because the versioned
     entry delegated indirectly through R527 instead of directly to the canonical
     production-content-entry.js required by production preflight.
   - R527 mobile LHRs proved a client/render slow path. The bad runs introduced a
     late fx-mag-heart-hit-r252 layout shift and ~1.8 s of legacy mobile CSS
     render blocking. R529 makes the real heart hit-surface part of initial HTML
     and keeps R528's mobile legacy CSS on the existing post-FCP scheduler.
   - Manual MAG pause is not a product contract. Normal MAG remains alive;
     reduced-motion/background lifecycle stays owned by the R528 runtime.
   - R531 hotfix refreshes only the proven lightweight preloader assets. The
     canonical quality stylesheet revision passes through from source HTML so
     production cannot pin a retired quality cache revision. */

const PUBLIC_HOSTS = new Set(['formatxsuite.com', 'www.formatxsuite.com']);
const HOMEPAGE_PATHS = new Set(['/', '/index.html', '/scifi-ui', '/scifi-ui/', '/scifi-ui/index.html']);
const CRITICAL_CORE_PATH = '/scifi-ui/styles/formatx-critical-core-r227.css';
const DEFERRED_SCHEDULER_RE = /formatx-deferred-css-r487\.js\?v=[^"']+/g;
const DEFERRED_SCHEDULER_URL = 'formatx-deferred-css-r487.js?v=20261126-r2257-single-activation-task_r2351-paint-watchdog-r2538-inflight-css-r2576-pending-watchdog-r2644-shared-style-snapshot-r2779-postpaint-fetch';
const EVENT_HORIZON_RE = /formatx-event-horizon\.js\?v=[^"']+/g;
const EVENT_HORIZON_URL = 'formatx-event-horizon.js?v=20260905-r531-preloader-effects-v2';
const DEFERRED_REDUCED_RE = /formatx-deferred-reduced-style-r232\.js\?v=[^"']+/g;
const DEFERRED_REDUCED_URL = 'formatx-deferred-reduced-style-r232.js?v=20260905-r531-preloader-owner';
const MOBILE_MEDIA = '(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 27/25)';
const DESKTOP_MEDIA = '(min-width: 901px) and (pointer: fine) and (min-aspect-ratio: 27/25)';
const HEART_STYLE_PATH = '/scifi-ui/styles/formatx-heart-core-r252.css';
const HEART_STYLE_LINK = '<link rel="stylesheet" fetchpriority="high" data-fx-heart-core-r252="true" href="/scifi-ui/styles/formatx-heart-core-r252.css?v=20260924-r1723-semantic-pointer-owner">';
const HEART_BUTTON = '<button type="button" class="fx-mag-heart-hit-r252" data-fx-heart-core-r252="true" aria-label="A FormatX élő MAG interakciójának indítása"></button>';

const MOBILE_LEGACY_PATHS = new Set([
  '/scifi-ui/styles/formatx-mobile-reference-layout-v1.css',
  '/scifi-ui/styles/formatx-flow-first-r74.css',
  '/scifi-ui/styles/formatx-responsive-text-guard-r72.css',
  '/scifi-ui/styles/formatx-mobile-proof-controls-r204.css',
  '/scifi-ui/styles/formatx-mobile-layout-r207.css',
  '/scifi-ui/styles/formatx-mobile-apex-composition.css',
]);
const GLOBAL_LEGACY_PATHS = new Set([
  '/scifi-ui/styles/formatx-critical-shell-v56.css',
  '/scifi-ui/styles/formatx-award-readiness.css',
  '/scifi-ui/styles/formatx-first-paint-r206.css',
  '/scifi-ui/styles/formatx-quality-r461.css',
]);

function isSafeMethod(request) {
  return request.method === 'GET' || request.method === 'HEAD';
}
function stylesheetPath(tag) {
  const hrefMatch = tag.match(/\bhref=(["'])(.*?)\1/i);
  if (!hrefMatch) return '';
  try { return new URL(hrefMatch[2], 'https://formatxsuite.com/scifi-ui/').pathname; }
  catch (_) { return ''; }
}
function withoutAttr(tag, name) {
  return tag.replace(new RegExp(`\\s${name}=(["'])(.*?)\\1`, 'gi'), '');
}
function addAttrs(tag, attrs) {
  return tag.replace(/\s*\/?>$/, close => `${attrs}${close}`);
}
function deferredMobile(tag) {
  let next = withoutAttr(withoutAttr(withoutAttr(withoutAttr(tag, 'media'), 'fetchpriority'), 'data-fx-r487-deferred-style'), 'data-fx-r487-media');
  return addAttrs(next, ` data-fx-r487-deferred-style="true" data-fx-r487-media="${MOBILE_MEDIA}" media="print" data-fx-r529-mobile-legacy="true"`);
}
function desktopCopy(tag) {
  let next = withoutAttr(withoutAttr(tag, 'media'), 'fetchpriority');
  return addAttrs(next, ` media="${DESKTOP_MEDIA}" data-fx-r529-desktop-preserved="true"`);
}
function restoreCriticalCoreFirstPaint(html) {
  return String(html || '').replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, tag => {
    if (stylesheetPath(tag) !== CRITICAL_CORE_PATH) return tag;
    const mediaMatch = tag.match(/\sdata-fx-r487-media=(["'])(.*?)\1/i);
    const originalMedia = mediaMatch ? mediaMatch[2] : 'all';
    let next = tag
      .replace(/\sdata-fx-r487-deferred-style=(["'])true\1/gi, '')
      .replace(/\sdata-fx-r487-media=(["'])(.*?)\1/gi, '')
      .replace(/\smedia=(["'])print\1/gi, '');
    if (originalMedia && originalMedia !== 'all' && !/\smedia=(["'])(.*?)\1/i.test(next)) {
      next = next.replace(/\s*\/?>$/, close => ` media="${originalMedia}"${close}`);
    }
    if (!/\sfetchpriority=/i.test(next)) {
      next = next.replace(/\s*\/?>$/, close => ` fetchpriority="high"${close}`);
    }
    return next;
  });
}
function stabilizeMobileFirstPaint(html) {
  return String(html || '').replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, tag => {
    const pathname = stylesheetPath(tag);
    if (MOBILE_LEGACY_PATHS.has(pathname)) return deferredMobile(tag);
    if (GLOBAL_LEGACY_PATHS.has(pathname)) {
      if (/data-fx-r487-deferred-style/i.test(tag)) return tag;
      return `${desktopCopy(tag)}\n  ${deferredMobile(tag)}`;
    }
    return tag;
  });
}
// Only the exact modern homepage's redundant R250 pair is replaced. Keep
// the existing final cascade position, original asset/version and media;
// deliver the sole functional stylesheet through the existing FCP owner.
const NATIVE_ORB_URL = '/scifi-ui/styles/formatx-native-orb-reference-r250.css?v=20260824-native-orb-r250';
function dedupeNativeOrbReference(html) {
  const source = String(html || '');
  if (!source.includes('data-fx-unified-mag-policy="r2800"')) return source;
  const tags = source.match(/<link\b[^>]*\bdata-fx-native-orb-reference-r250=["']true["'][^>]*>/gi) || [];
  if (tags.length !== 2) return source;
  const authored = tags.find(tag => tag.includes('data-fx-postpaint-href="'+NATIVE_ORB_URL+'"') && tag.includes('media="not all"'));
  const active = tags.find(tag => /\shref=/.test(tag) && tag.includes('href="'+NATIVE_ORB_URL+'"') && tag.includes('media="(max-width: 900px)"'));
  if (!authored || !active) return source;
  // The R487 scheduler adds the exact href only after a committed painted
  // frame, then restores the same narrow media. No inactive duplicate fetch.
  const sole = '<link rel="stylesheet" data-fx-native-orb-reference-r250="true" data-fx-r487-deferred-style="true" data-fx-r487-media="(max-width: 900px)" media="print" data-fx-postpaint-href="'+NATIVE_ORB_URL+'">';
  return source.replace(authored, '').replace(active, sole);
}
function injectStaticHeart(html) {
  let source = String(html || '');
  const links = source.match(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi) || [];
  if (!links.some(tag => stylesheetPath(tag) === HEART_STYLE_PATH)) {
    source = source.replace('</head>', `  ${HEART_STYLE_LINK}\n</head>`);
  }
  if (!source.includes('class="fx-mag-heart-hit-r252"')) {
    source = source.replace(/<div\s+class=(["'])hero-space\1\s*>/i, match => `${match}\n          ${HEART_BUTTON}`);
  }
  return source;
}
// Keep the critical page geometry and all control handlers in their
// original order. The post-paint owner already preserves script attributes,
// order and the fallback deadline for secondary, non-interactive content.
const readingAssets = new Set([
  'formatx-event-horizon-retired-r2440.js', 'formatx-category-positioning.js',
  'formatx-infinite-scroll.js', 'platform-status.js', 'formatx-copy-polish.js',
  'release-metadata.js', 'formatx-public-shell.js', 'formatx-content-standard.js',
  'formatx-seo.js', 'formatx-content-finalizer.js', 'formatx-platform-surface-finalizer.js',
  'formatx-organism-trust.js', 'formatx-organism-semantic-state.js', 'formatx-feedback.js'
]);
function scheduleReadingAssets(html) {
  if (!html.includes('data-fx-unified-mag-policy="r2800"') ||
      !html.includes('data-fx-deferred-css-r487="true"')) return html;
  return html.replace(/<script defer [^>]*>/gi, tag => {
    const src = tag.match(/\ssrc="(?:\.\/|\/scifi-ui\/)scripts\/([^"?/]+)(?:\?[^"]*)?"/);
    if (!src || !readingAssets.has(src[1])) return tag;
    return tag.replace(/\ssrc="/, ' data-fx-postpaint-src="');
  });
}
// R3022: media=print alone still downloads a secondary stylesheet during
// critical paint. Keep the existing R487 activation order and media,
// but admit these explicitly deferred secondary assets only after FCP.
// Never touch an active stylesheet, a preload, or a legacy/non-home page.
const deferredReadingStyles = new Set([
  '/scifi-ui/styles/formatx-critical-core-r227.css',
  '/scifi-ui/styles/formatx-continuous-scroll.css',
  '/scifi-ui/styles/formatx-seamless-loop.css',
  '/scifi-ui/styles/platform-status.css',
  '/scifi-ui/styles/formatx-copy-polish.css',
  '/scifi-ui/styles/formatx-feedback.css',
  '/scifi-ui/styles/single-language-toggle.css',
  '/scifi-ui/styles/formatx-content-standard.css',
  ...MOBILE_LEGACY_PATHS, ...GLOBAL_LEGACY_PATHS
]);
function scheduleReadingStyles(html) {
  if (!html.includes('data-fx-unified-mag-policy="r2800"') ||
      !html.includes('data-fx-deferred-css-r487="true"')) return html;
  return html.replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, tag => {
    if (!/\sdata-fx-r487-deferred-style=["']true["']/.test(tag) ||
        !/\smedia=["']print["']/.test(tag) ||
        /\sdata-fx-postpaint-href=/.test(tag) ||
        !/\shref=["']/.test(tag)) return tag;
    const href = tag.match(/\shref=(["'])(.*?)\1/i)?.[2];
    let pathname;
    try { pathname = new URL(href, 'https://formatxsuite.com/scifi-ui/').pathname; }
    catch (_) { return tag; }
    if (!deferredReadingStyles.has(pathname)) return tag;
    return tag.replace(/\shref=/i, ' data-fx-postpaint-href=');
  });
}
function r529Headers(source) {
  const headers = new Headers(source);
  headers.set('X-FormatX-Transport-Stability', 'r529-direct-canonical-living-core');
  headers.set('X-FormatX-Edge-Stability', 'r529-r527-fcp-r528-mobile-post-fcp');
  headers.set('X-FormatX-CSS-Scheduler', 'r526-post-first-contentful-paint');
  headers.set('X-FormatX-Product-Contract', 'r529-living-core-no-manual-pause');
  headers.set('X-FormatX-Mobile-LCP', 'static-heart-hit-plus-legacy-post-fcp');
  headers.set('X-FormatX-Preloader', 'r531-extended-effects-navigation-owned');
  headers.set('X-FormatX-Preloader-Cache', 'r531-effects-v2-fresh-assets');
  return headers;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // Defense in depth: the production entry must never serve an anonymous
    // binary or an HTML 200 fallback for this account-gated release path.
    if((request.method==='GET'||request.method==='HEAD')
       && PUBLIC_HOSTS.has(url.hostname)
       && ['/download/multiplatform','/download/android','/download/android-native-beta'].includes(url.pathname)){
      const accountGate=await requireDownloadAccount(request,env);
      if(accountGate)return accountGate;
    }
    const response = await canonicalProduction.fetch(request, env, ctx);
    if (!isSafeMethod(request) || !PUBLIC_HOSTS.has(url.hostname)) return response;

    const headers = r529Headers(response.headers);
    // R2293: all public HTML is decoded and re-encoded as UTF-8 by this Worker.
    if (/^text\/html(?:\s*;|$)/i.test(headers.get('Content-Type') || '')) {
      headers.set('Content-Type', 'text/html; charset=utf-8');
    }
    if (request.method === 'HEAD') {
      headers.delete('Content-Length');
      return new Response(null, { status: response.status, statusText: response.statusText, headers });
    }
    const type = headers.get('Content-Type') || '';
    if (!type.includes('text/html')) {
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }

    // R2342: canonical homepage owns first-paint/deferred media. Restoring
    // this legacy critical-core link before paint on production only causes
    // a different cascade and a blocking desktop CSS request. Preserve the
    // validated source scheduler on all homepage aliases, for every visitor.
    let html = await response.text();
    if (!HOMEPAGE_PATHS.has(url.pathname)) html = restoreCriticalCoreFirstPaint(html);
    // R2421: canonical production already owns all homepage startup URLs.
    // Preserve the validated paint watchdog and current preloader/recovery
    // revisions; only legacy non-home documents use the historical keys.
    if (!HOMEPAGE_PATHS.has(url.pathname)) {
      html = html.replace(DEFERRED_SCHEDULER_RE, DEFERRED_SCHEDULER_URL);
      html = html.replace(EVENT_HORIZON_RE, EVENT_HORIZON_URL);
      html = html.replace(DEFERRED_REDUCED_RE, DEFERRED_REDUCED_URL);
    }
    if (HOMEPAGE_PATHS.has(url.pathname)) {
      html = stabilizeMobileFirstPaint(html);
      html = injectStaticHeart(html);
      html = dedupeNativeOrbReference(html);
      html = scheduleReadingAssets(html);
      html = scheduleReadingStyles(html);
    }
    headers.delete('Content-Length');
    headers.delete('Content-Encoding');
    headers.delete('ETag');
    headers.set('Cache-Control', 'no-store, max-age=0');
    return new Response(html, { status: response.status, statusText: response.statusText, headers });
  },
};
