// NAVI01613 — test chuyển hướng help -> docs. Chạy: node test-redirect.js   (không cần cài gì)
const path = require('path');
const fs = require('fs');

(async () => {
  const core = await import(path.join(__dirname, '_redirect/core.mjs'));
  const MAP = (await import(path.join(__dirname, '_redirect/mapping.mjs'))).default;
  const D = 'https://docs.naviplus.io';
  const W = 'https://naviplus.io';
  let pass = 0, fail = 0;
  const bad = [];
  function eq(name, got, want) {
    if (got === want) pass++;
    else { fail++; bad.push(`${name}\n    got : ${got}\n    want: ${want}`); }
  }
  const loc = (p, s = '') => { const r = core.resolve(p, s, MAP); return r ? r.location : null; };

  // ---- [đường vào, đích mong đợi] viết tay (không tính từ chính bảng) ----
  const cases = [
    // EN: bảng
    ['/docs/usage/tabbar-bottom-navigation/publishing-on-shopify/', D + '/docs/publish/publish-a-tab-bar-or-floating-button/'],
    ['/docs/menu-items/item-link-types/', D + '/docs/menu-items/link-a-menu-item/'],
    ['/docs/publish/publish-filter/', D + '/docs/reference/menu-visibility-settings/'],
    ['/docs/how-to-install-navi/', D + '/docs/get-started/install-navi/'],
    ['/docs/usage/explore-common-menus/', D + '/docs/create-a-menu/which-menu-fits-your-store/'],
    ['/docs/frequently-asked-questions/how-does-navi-support-seo/', D + '/docs/about/speed-security-seo/#seo'],
    // EN: 14 bài mới
    ['/docs/usage/general/apply-multi-language/', D + '/docs/manage/language-syntax/'],
    ['/docs/usage/shopify/use-the-multi-language-feature/', D + '/docs/manage/language-syntax/'],
    ['/docs/usage/general/menu-depth/', D + '/docs/menu-items/menu-depth/'],
    ['/docs/usage/debug-mode-find-css-selectors/', D + '/docs/publish/debug-mode/'],
    ['/docs/integrations/wordpress-woocommerce/install-plugin/', D + '/docs/get-started/wordpress-woocommerce/'],
    ['/docs/usage/mega-menu-desktop/publish-on-wordpress/', D + '/docs/get-started/wordpress-woocommerce/'],
    ['/docs/usage/slide-menu-hamburger-menu/publishing-on-wix/', D + '/docs/get-started/wix-and-other-websites/'],
    ['/docs/usage/tabbar-bottom-navigation/publish-on-wordpress-woo-wix-others/', D + '/docs/get-started/wix-and-other-websites/'],
    ['/docs/common-first-questions/', D + '/docs/help/first-questions/'],
    ['/docs/usage/mega-menu-desktop/faq/', D + '/docs/troubleshooting/desktop-mega-menu-faq/'],
    ['/docs/ai/create-menu-structure/', D + '/docs/manage/ai-menu-structure/'],
    ['/docs/frequently-asked-questions/customize-user-interface-ui/using-built-in-settings-or-custom-css/', D + '/docs/style/settings-or-custom-css/'],
    ['/docs/usage/menu-structure-and-css/', D + '/docs/style/write-custom-css/'],
    ['/docs/development/setup-visibility-rule/', D + '/docs/menu-items/visibility-rule-examples/'],
    ['/docs/frequently-asked-questions/second-cdn-bunnycdn/', D + '/docs/manage/second-cdn/'],
    ['/docs/integrations/chat-tools/tidi-chat/', D + '/docs/menu-items/open-chat-and-theme-panels/'],
    ['/docs/limitation/shopify-bottom-bar-issue-on-google-app-iphone/', D + '/docs/troubleshooting/tab-bar-google-app-iphone/'],
    // ideas-use, link sai trong code
    ['/docs/usage/grid-menu/ideas-use/', D + '/docs/create-a-menu/create-an-icon-menu/'],
    ['/docs/usage/mega-menu/how-to-use/', D + '/docs/create-a-menu/create-a-desktop-mega-menu/'],
    ['/docs/usage/fab/how-to-use/', D + '/docs/create-a-menu/create-a-floating-button/'],
    // đối tác -> website
    ['/docs/partership/earn-up-to-225-revshare-with-navi/', D + '/docs/help/revshare-program/'],
    // vi
    ['/vi/docs/usage/general/menu-depth/', D + '/vi/docs/menu-items/menu-depth/'],
    ['/vi/docs/menu-items/item-link-types/', D + '/vi/docs/menu-items/link-a-menu-item/'],
    ['/vi/vi/docs/menu-items/item-link-types/', D + '/vi/docs/menu-items/link-a-menu-item/'],
    ['/vi/', D + '/vi/home/'],
    ['/vi/home/', D + '/vi/home/'],
    ['/vi/docs/partership/earn-up-to-225-revshare-with-navi/', D + '/vi/docs/help/revshare-program/'],
    ['/vi/docs/zzz-khong-co/', D + '/vi/home/'],
    // NAVI01613 TRANS: de fr es it jp pt-br zh-cn (và mã viết sai pt, zh, ja, zh-CN) -> bản dịch tương ứng trên docs
    ['/de/docs/menu-items/item-link-types/', D + '/de/docs/menu-items/link-a-menu-item/'],
    ['/fr/docs/how-to-install-navi/', D + '/fr/docs/get-started/install-navi/'],
    ['/es/docs/usage/general/menu-depth/', D + '/es/docs/menu-items/menu-depth/'],
    ['/it/docs/publish/publish-filter/', D + '/it/docs/reference/menu-visibility-settings/'],
    ['/pt-br/docs/how-to-install-navi/', D + '/pt-br/docs/get-started/install-navi/'],
    ['/zh-cn/docs/how-to-install-navi/', D + '/zh-cn/docs/get-started/install-navi/'],
    ['/zh-CN/docs/how-to-install-navi/', D + '/zh-cn/docs/get-started/install-navi/'],
    ['/zh/docs/how-to-install-navi/', D + '/zh-cn/docs/get-started/install-navi/'],
    ['/pt/docs/how-to-install-navi/', D + '/pt-br/docs/get-started/install-navi/'],
    ['/ja/docs/how-to-install-navi/', D + '/jp/docs/get-started/install-navi/'],
    ['/jp/docs/how-to-install-navi/', D + '/jp/docs/get-started/install-navi/'],
    ['/de/de/docs/how-to-install-navi/', D + '/de/docs/get-started/install-navi/'],
    ['/de/vi/docs/how-to-install-navi/', D + '/de/docs/get-started/install-navi/'],
    ['/fr/sitemap.xml', D + '/sitemap.xml'],
    ['/zh-cn/', D + '/zh-cn/home/'],
    ['/ja/', D + '/jp/home/'],
    ['/de/', D + '/de/home/'],
    ['/pt-br/home/', D + '/pt-br/home/'],
    // không dấu / cuối, index.html, chữ hoa, //
    ['/docs/how-to-install-navi', D + '/docs/get-started/install-navi/'],
    ['/docs/how-to-install-navi/index.html', D + '/docs/get-started/install-navi/'],
    ['/docs/how-to-install-navi.html', D + '/docs/get-started/install-navi/'],
    ['/vi/docs/how-to-install-navi', D + '/vi/docs/get-started/install-navi/'],
    ['/Docs/How-To-Install-Navi/', D + '/docs/get-started/install-navi/'],
    ['//docs//how-to-install-navi//', D + '/docs/get-started/install-navi/'],
    ['/docs/menu-items/item-visibility//', D + '/docs/menu-items/show-items-only-where-you-want/'],
    // rác dính cuối link trong bài website
    ['/docs/menu-items/item-link-types/%EF%BC%89%EF%BC%89%E3%80%82/', D + '/docs/menu-items/link-a-menu-item/'],
    // /manual (GitBook cũ)
    ['/manual', D + '/docs/get-started/how-navi-works/'],
    ['/manual/', D + '/docs/get-started/how-navi-works/'],
    ['/manual/faqs/what-is-menu-depth-and-how-to-use', D + '/docs/menu-items/menu-depth/'],
    ['/manual/faqs/others/navi+-service-plan-policies.-starter-business-and-elite', D + '/docs/help/plans-and-billing/'],
    ['/manual/faqs/others/navi%2B-service-plan-policies.-starter-business-and-elite/', D + '/docs/help/plans-and-billing/'],
    ['/manual/faqs/is-navi+-fast-does-it-affect-website-speed', D + '/docs/troubleshooting/does-navi-slow-down-my-store/'],
    ['/vi/manual/faqs/others/why-navi-not-display/', D + '/vi/docs/troubleshooting/menu-not-showing/'],
    ['/manual/chua-co-trong-bang/', D + '/home/'],
    // gốc, home, mẫu rác
    ['/', D + '/home/'],
    ['/home/', D + '/home/'],
    ['', D + '/home/'],
    ['/docs/', D + '/home/'],
    ['/{lang}/docs/...', D + '/home/'],
    ['/padding', D + '/home/'],
    // đường lạ
    ['/khong-co-gi-o-day/', D + '/home/'],
    ['/docs/usage/mot-bai-khong-ton-tai/', D + '/home/'],
    ['/assets/images/x.png', D + '/home/'],
    ['/design/', D + '/home/'],            // "/de" không bị cắt nhầm khỏi "/design"
    ['/items/', D + '/home/'],             // "/it" không bị cắt nhầm khỏi "/items"
    // sitemap, robots
    ['/sitemap.xml', D + '/sitemap.xml'],
    ['/robots.txt', D + '/robots.txt'],
    ['/vi/sitemap.xml', D + '/sitemap.xml'],
  ];
  for (const [p, want] of cases) eq('EN/VI ' + JSON.stringify(p), loc(p), want);

  // query giữ nguyên; hash của đích giữ sau query
  eq('query', loc('/docs/how-to-install-navi/', '?utm_source=app&x=1'), D + '/docs/get-started/install-navi/?utm_source=app&x=1');
  eq('query vi', loc('/vi/docs/usage/general/menu-depth/', '?a=b'), D + '/vi/docs/menu-items/menu-depth/?a=b');
  eq('query + hash đích', loc('/docs/frequently-asked-questions/how-does-navi-support-seo/', '?a=b'), D + '/docs/about/speed-security-seo/?a=b#seo');
  eq('query fallback', loc('/zzz/', '?q=1'), D + '/home/?q=1');

  // trang pháp lý + RevShare: redirect sang docs mới (mọi ngôn ngữ)
  eq('pháp lý terms', loc('/docs/resources/terms-and-condition/'), D + '/docs/help/terms-of-service/');
  eq('pháp lý terms vi', loc('/vi/docs/resources/terms-and-condition/'), D + '/vi/docs/help/terms-of-service/');
  eq('pháp lý privacy vi', loc('/vi/docs/resources/privacy-policy/'), D + '/vi/docs/help/privacy-policy/');
  eq('pháp lý privacy de', loc('/de/docs/resources/privacy-policy/'), D + '/de/docs/help/privacy-policy/');
  eq('pháp lý privacy không /', loc('/docs/resources/privacy-policy'), D + '/docs/help/privacy-policy/');
  eq('resources', loc('/docs/resources/'), D + '/docs/help/');
  eq('revshare', loc('/docs/partership/earn-up-to-225-revshare-with-navi/'), D + '/docs/help/revshare-program/');
  eq('revshare vi', loc('/vi/docs/partership/'), D + '/vi/docs/help/revshare-program/');

  // trạng thái
  const r = core.resolve('/docs/how-to-install-navi/', '', MAP);
  eq('status 301', r.status, 301);

  // ---- bất biến của cả bảng ----
  const docsPermalinks = fs.existsSync('/Volumes/KS/scratch/tmp/navi01613/docs-permalinks.json')
    ? JSON.parse(fs.readFileSync('/Volumes/KS/scratch/tmp/navi01613/docs-permalinks.json', 'utf8')) : null;
  const NEW14 = new Set(['/docs/manage/language-syntax/', '/docs/menu-items/menu-depth/', '/docs/publish/debug-mode/',
    '/docs/get-started/wordpress-woocommerce/', '/docs/get-started/wix-and-other-websites/', '/docs/help/first-questions/',
    '/docs/troubleshooting/desktop-mega-menu-faq/', '/docs/manage/ai-menu-structure/', '/docs/style/settings-or-custom-css/',
    '/docs/style/write-custom-css/', '/docs/menu-items/visibility-rule-examples/', '/docs/manage/second-cdn/',
    '/docs/menu-items/open-chat-and-theme-panels/', '/docs/troubleshooting/tab-bar-google-app-iphone/',
    '/docs/help/terms-of-service/', '/docs/help/privacy-policy/', '/docs/help/revshare-program/']);
  const LANGS9 = [['vi', 'vi'], ['de', 'de'], ['fr', 'fr'], ['es', 'es'], ['it', 'it'], ['jp', 'ja'], ['pt-br', 'pt'], ['zh-cn', 'zh']];
  const hasLangPerma = {};
  if (docsPermalinks) for (const [code] of LANGS9) hasLangPerma[code] = Object.keys(docsPermalinks).some((k) => k.startsWith('/' + code + '/docs/'));
  let keys = 0;
  for (const [old, url] of Object.entries(MAP)) {
    keys++;
    const placeholder = /[{}]|\/\.\.\.|^\/\.\/|^\/padding/.test(old);
    if (core.PASSTHROUGH.includes(old)) {
      eq('khoá pháp lý giữ ở help ' + old, loc(old), null);
    } else if (!placeholder) {
      eq('khoá ' + old + ' EN', loc(old), url);
      const isDocs = url.startsWith(D + '/');
      for (const [code, alias] of LANGS9) {
        const want = isDocs ? (url === D + '/home/' ? D + '/' + code + '/home/' : D + '/' + code + url.slice(D.length)) : url;
        eq('khoá ' + old + ' ' + code, loc('/' + alias + old), want);
      }
    }
    eq('đích hợp lệ ' + old, /^https:\/\/(docs\.naviplus\.io|naviplus\.io)\//.test(url), true);
    eq('đích không phải help ' + old, url.includes('help.naviplus.io'), false);
    if (docsPermalinks && url.startsWith(D + '/')) {
      const p = url.slice(D.length).split('#')[0];
      if (p !== '/home/' && !NEW14.has(p)) {
        eq('đích EN tồn tại ' + old, p in docsPermalinks, true);
        for (const [code] of LANGS9) {
          if (hasLangPerma[code]) eq('đích ' + code + ' tồn tại ' + old, ('/' + code + p) in docsPermalinks, true);
        }
      }
    }
  }

  console.log(`cases viết tay: ${cases.length + 8}, khoá bảng: ${keys}`);
  console.log(`PASS ${pass}   FAIL ${fail}`);
  if (fail) { console.log(bad.join('\n')); process.exit(1); }
})();
