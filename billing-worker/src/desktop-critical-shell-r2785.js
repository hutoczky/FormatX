const DESKTOP_PLATFORMS = new Set(['"Linux"', '"Windows"', '"macOS"', '"Chrome OS"']);
const SHELL_PATH = '/scifi-ui/styles/formatx-critical-shell-v56.css';
const LINK = /<link\b(?=[^>]*\bdata-fx-critical-shell="v56")(?=[^>]*\bdata-fx-r529-desktop-preserved="true")[^>]*>/gi;
const META_POLICY = /(<meta\b(?=[^>]*\bhttp-equiv="Content-Security-Policy")[^>]*\bcontent=")([^"]+)(")/gi;
const STYLE_SRC = /(^|;)(\s*style-src\s+)([^;]+)/i;

function withExactStyleHash(policy, token) {
  if (!policy || /(?:^|;)\s*style-src-elem(?:\s|;|$)/i.test(policy)
      || !STYLE_SRC.test(policy)) return null;
  return policy.replace(STYLE_SRC, (all, sep, directive, values) => {
    const list = values.trim().split(/\s+/);
    if (!list.includes("'self'") || list.includes("'none'")) return all;
    return list.includes(token) ? all : sep + directive + values.trimEnd() + ' ' + token;
  });
}

// Keep the existing desktop-only media/cascade slot and original mobile
// deferred link. Pass the original bytes for every unsupported variant.
export async function desktopCriticalShell(request, html, headers, css) {
  if (request.headers.get('Sec-CH-UA-Mobile') !== '?0'
      || !DESKTOP_PLATFORMS.has(request.headers.get('Sec-CH-UA-Platform'))
      || typeof css !== 'string' || /<\/style/i.test(css)) return html;
  const links = [...html.matchAll(LINK)];
  const metas = [...html.matchAll(META_POLICY)];
  if (links.length !== 1 || metas.length !== 1) return html;
  const link = links[0][0];
  const href = link.match(/\bhref="([^"]+)"/i)?.[1];
  const media = link.match(/\bmedia="([^"]+)"/i)?.[1];
  if (!href || !media || href.split('?')[0] !== SHELL_PATH) return html;
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(css)));
  const token = "'sha256-" + btoa(String.fromCharCode(...digest)) + "'";
  const policy = withExactStyleHash(headers.get('Content-Security-Policy'), token);
  const meta = withExactStyleHash(metas[0][2], token);
  if (!policy?.includes(token) || !meta?.includes(token)) return html;
  let output = html.replace(META_POLICY, (_all, start, _policy, end) => start + meta + end);
  output = output.replace(LINK, () =>
    '<style data-fx-critical-shell="v56" data-fx-r529-desktop-preserved="true" media="' + media + '">' + css + '</style>'
  );
  headers.set('Content-Security-Policy', policy);
  headers.set('X-FormatX-Desktop-Critical-Shell', 'inline-r2785-exact-css');
  return output;
}
