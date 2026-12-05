// NAVI01613 — lõi chuyển hướng help.naviplus.io -> docs.naviplus.io (hàm thuần, không phụ thuộc Cloudflare).
// Dùng bởi functions/_middleware.js (Pages Function) và test-redirect.js (node).
// Thư mục này bắt đầu bằng "_" nên Jekyll KHÔNG đưa vào _site.

export const DOCS = 'https://docs.naviplus.io';
export const HOME_EN = DOCS + '/home/';      // "/" của docs là trang "Redirecting…" (redirect_from) nên trỏ thẳng /home/
export const HOME_VI = DOCS + '/vi/home/';   // tương tự: /vi/ là trang Redirecting…

// NAVI01613 (TRANS): docs có 9 ngôn ngữ — en + vi + de fr es it jp pt-br zh-cn. Mã help cũ (kể cả viết sai) -> mã thư mục docs.
export const LANG_CODE = { vi: 'vi', de: 'de', fr: 'fr', es: 'es', it: 'it', jp: 'jp', ja: 'jp', 'pt-br': 'pt-br', pt: 'pt-br', 'zh-cn': 'zh-cn', zh: 'zh-cn' };

// Tiền tố ngôn ngữ của help cũ (kể cả viết sai: pt, zh, ja, zh-CN). Có thể lặp (/vi/vi/).
const LANG_RE = /^\/(vi|de|fr|es|it|jp|ja|pt-br|pt|zh-cn|zh)(?=\/|$)/;

// Trang pháp lý đã có bản thật trên docs (NAVI01613 LEGAL) nên không còn passthrough. Giữ mảng rỗng để hạ tầng/test dùng chung.
export const PASSTHROUGH = [];

// Chuẩn hoá path: giải mã, chữ thường, bỏ rác không-ASCII, gộp //, bỏ index.html/.html, bỏ tiền tố ngôn ngữ.
export function normalizePath(pathname) {
  let p = pathname || '/';
  try { p = decodeURIComponent(p); } catch (e) { /* giữ nguyên nếu %-escape hỏng */ }
  p = p.toLowerCase();
  const bad = p.search(/[^\x21-\x7e]/);          // ký tự không ASCII / khoảng trắng / điều khiển (vd "））。")
  if (bad >= 0) p = p.slice(0, bad);
  p = p.replace(/\/{2,}/g, '/');
  if (p[0] !== '/') p = '/' + p;
  p = p.replace(/\/index\.html$/, '/').replace(/\.html$/, '/');
  let lang = 'en';
  let first = true;
  for (;;) {
    const m = LANG_RE.exec(p);
    if (!m) break;
    if (first) { lang = LANG_CODE[m[1]] || 'en'; first = false; }
    p = p.slice(m[0].length) || '/';
  }
  if (p[0] !== '/') p = '/' + p;
  return { path: p, lang };
}

function candidates(p) {
  const withSlash = p.endsWith('/') ? p : p + '/';
  const noSlash = withSlash.length > 1 ? withSlash.slice(0, -1) : withSlash;
  return [withSlash, noSlash];
}

// Chuyển URL docs EN sang bản ngôn ngữ L: /<L>/docs/... ; /home/ -> /<L>/home/ (đích ngoài docs giữ nguyên).
export function toLang(url, L) {
  if (!L || L === 'en' || !url.startsWith(DOCS + '/')) return url;
  const rest = url.slice(DOCS.length);                  // bắt đầu bằng /
  if (rest === '/' || rest.startsWith('/home/')) return DOCS + '/' + L + '/home/' + rest.slice('/home/'.length).replace(/^\/$/, '');
  if (new RegExp('^/(vi|de|fr|es|it|jp|pt-br|zh-cn)/').test(rest)) return url;
  return DOCS + '/' + L + rest;
}
export const toVi = (url) => toLang(url, 'vi');

function withQuery(target, search) {
  if (!search || search === '?') return target;
  const h = target.indexOf('#');
  const base = h >= 0 ? target.slice(0, h) : target;
  const hash = h >= 0 ? target.slice(h) : '';
  return base + (base.includes('?') ? '&' + search.slice(1) : search) + hash;
}

/**
 * @param {string} pathname  vd "/vi/docs/usage/general/menu-depth/"
 * @param {string} search    vd "?utm=1" hoặc ""
 * @param {Object} map       old_path (không tiền tố ngôn ngữ, có dấu / cuối) -> URL docs EN hoặc URL ngoài
 * @returns {null | {status:301, location:string, key:string|null, lang:string}}  null = để help tự phục vụ; lang = en|vi|de|fr|es|it|jp|pt-br|zh-cn
 */
export function resolve(pathname, search, map) {
  const { path, lang } = normalizePath(pathname);
  const cands = candidates(path);

  for (const c of cands) if (PASSTHROUGH.includes(c)) return null;

  if (cands[0] === '/sitemap.xml/' || path === '/sitemap.xml') return { status: 301, location: DOCS + '/sitemap.xml', key: 'sitemap', lang };
  if (cands[0] === '/robots.txt/' || path === '/robots.txt') return { status: 301, location: DOCS + '/robots.txt', key: 'robots', lang };

  let target = null, key = null;
  for (const c of cands) {
    if (Object.prototype.hasOwnProperty.call(map, c)) { target = map[c]; key = c; break; }
  }
  if (target === null) target = HOME_EN;
  if (lang !== 'en') target = toLang(target, lang);
  return { status: 301, location: withQuery(target, search), key, lang };
}
