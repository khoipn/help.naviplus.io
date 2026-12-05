# Chuyển hướng help.naviplus.io → docs.naviplus.io (NAVI01613)

Cloudflare Pages Function (middleware) trả **301** cho mọi đường dẫn của help sang bài tương ứng trên docs.

| File | Việc |
|---|---|
| `functions/_middleware.js` | Pages Function: gọi `resolve()`, trả 301 (giữ `?query`). Chỉ GET/HEAD. |
| `_redirect/core.mjs` | Logic thuần: bỏ tiền tố ngôn ngữ, tra bảng, `vi` → chèn `/vi`, không có → trang chủ docs. |
| `_redirect/mapping.mjs` | Bảng 186 dòng (sinh từ `mapping-final.json`; nguồn: `/Volumes/KS/scratch/tmp/navi01613/tools/build_mapping.py`). |
| `test-redirect.js` | Test: `node test-redirect.js` (không cần cài gì). Phải ra `FAIL 0`. |

Quy tắc: `/vi|de|fr|es|it|jp|ja|pt|pt-br|zh|zh-cn/…` (lặp `/vi/vi/` cũng được) bị bỏ → tra bảng (thử có/không `/` cuối, bỏ `index.html`/`.html`, không phân biệt hoa thường) → `vi` được chèn `/vi` trước `/docs/` (đích ngoài docs giữ nguyên); ngôn ngữ khác → bản EN docs; không có trong bảng → `https://docs.naviplus.io/home/` (vi: `/vi/home/`). `sitemap.xml`, `robots.txt` → bản của docs.

Trang pháp lý và RevShare đã có bản thật trên docs (`/docs/help/terms-of-service/`, `privacy-policy/`, `revshare-program/`) nên `PASSTHROUGH` trong `core.mjs` để rỗng (NAVI01613 LEGAL).

## Bật
1. Hai repo đã sửa xong, test `node test-redirect.js` pass.
2. Push repo **docs trước** (để đích và 404 thật đã sống), **help sau**: Cloudflare Pages build từ git, thư mục `functions/` ở gốc repo được nhận tự động, không cần cấu hình thêm.
3. Kiểm sau deploy: `curl -sI https://help.naviplus.io/docs/usage/general/menu-depth/` → `301` + `location: https://docs.naviplus.io/docs/menu-items/menu-depth/`; `curl -sI https://help.naviplus.io/vi/docs/usage/general/menu-depth/` → `/vi/docs/menu-items/menu-depth/`.

## Quay lui
Xoá `functions/` (và `_redirect/` nếu muốn) rồi push lại: help trở về nguyên trạng (nội dung cũ vẫn còn trong repo, không bị xoá). Trình duyệt có thể nhớ 301 tối đa 1 giờ (`Cache-Control: max-age=3600`); Cloudflare cache theo cùng thời hạn.

## Lưu ý
- Pages Functions tính theo số request: gói Free giới hạn 100.000 lượt/ngày cho Functions. Nếu help bị bot cào nhiều (xem kho `#pages-spa-fallback-bay-bot-link-tuong-doi`), cân nhắc gói trả phí hoặc chuyển sang `_redirects` tĩnh.
- Các luật cũ trong `_redirects` vẫn còn; chúng chạy trước hoặc sau Function đều dẫn tới docs nên không mâu thuẫn.
