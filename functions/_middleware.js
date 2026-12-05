// NAVI01613 — help.naviplus.io -> docs.naviplus.io: 301 cho mọi đường dẫn (Cloudflare Pages Function, middleware).
// Quay lui: xoá thư mục functions/ (và _redirect/) rồi deploy lại. Xem _redirect/README.md.
import { resolve } from '../_redirect/core.mjs';
import MAP from '../_redirect/mapping.mjs';

export async function onRequest(context) {
  const { request, next } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  const url = new URL(request.url);
  const r = resolve(url.pathname, url.search, MAP);
  if (!r) return next();                       // trang pháp lý: để help tự phục vụ (xem PASSTHROUGH trong core.mjs)
  return new Response(null, {
    status: 301,
    headers: { Location: r.location, 'Cache-Control': 'public, max-age=3600' },
  });
}
