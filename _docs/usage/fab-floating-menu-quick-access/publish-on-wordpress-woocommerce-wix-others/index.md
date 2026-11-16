---
description: 'If you deploy your website on Shopify, please install the dedicated Shopify app here: <https://apps.shopify.com/pronavi-navigation-design> - It is optimized ...'
layout: default
permalink: /docs/usage/fab-floating-menu-quick-access/publish-on-wordpress-woocommerce-wix-others/
title: Publish on Squarespace / Others
---
# Publish on Squarespace / Others

> **On WordPress?** Use the dedicated [Naviplus Menu Builder plugin]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/publish-on-wordpress/) instead of the manual embed below — no theme edits, the Floating Button renders site-wide automatically once published in the editor.

> **On Shopify?** Install the dedicated [Shopify app](https://apps.shopify.com/pronavi-navigation-design) — it's optimised for the platform with built-in publish options.

> **On Wix?** See the dedicated **[Publish on Wix]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/publishing-on-wix/)** guide — install the Navi+ app from the Wix App Market and it embeds automatically, no code. The manual embed below is only for Squarespace, Webflow, and custom sites.

This page covers the **manual script embed** method, which is the right path for [Squarespace](https://www.squarespace.com/ "Squarespace"), [Webflow](https://webflow.com/ "Webflow"), [Magento](https://magento-opensource.com/ "Magento"), and custom websites built with PHP, Node.js, or pure HTML. You have the following implementation methods:

### 1. Embed Navi+ on Your Website

This implementation method is suitable for all menu types that Navi+ currently supports, including: Bottom Tab Bar, Mega Menu, Hamburger Menu, Floating Button and Category Grid. This code only needs to be used once for all menus.

```html
<!-- Insert this code to the <head> of website. (c) naviplus.io -->
<script>(window._navi_setting ||= []).push({
   token: "NAVI123456"
});</script>
&lt;script src="https://live.naviplus.app/start.js" async&gt;&lt;/script&gt;
<!-- Insert this code to the <head> of website -->
```

### FAQ (Frequently Asked Questions)

<details><summary>What is token?</summary>
<p>Each Navi+ account is assigned a unique token. You can view and copy this token directly from the application header. The token is used to securely publish your menu.</p>
</details>

<details><summary>What is https://live.naviplus.app/start.js?</summary>
<p>This is Navi+’s fixed URL that contains the application’s initialization logic. The script is lightweight (around 4KB), allowing it to load quickly across most devices and network conditions. It is delivered via Cloudflare and BunnyCDN to provide stable global performance and reliable compatibility with modern browsers.</p>
<p>Using the async loading method also means it does not affect the website’s loading process.</p>
</details>

<details><summary>Does this embed code slow down my website?</summary>
<p>The code below is extremely lightweight and can be inserted into your website without affecting speed (only taking about 100-200ms for the first load and 0ms for subsequent loads), customer experience, or SEO scores</p>
</details>

<details><summary>What is the best place to insert this code snippet?</summary>
<p>In the head section (or as early as possible). Why? The website will sequentially load resources to render the interface. Placing Navi+ earliest in the HTML code will help your menu be ready to display as soon as possible by waiting until conditions are met, then the menu will immediately appear. This improves user experience.</p>
</details>

<details><summary>How can I tell if this code has been successfully embedded on my website?</summary>
<p>There are two ways:</p>
<p><strong>Method 1 (for everyone):</strong></p>
<p>Open your website with the suffix #navidebug-on, for example: <a href="https://domain.com#navidebug-on">https://domain.com#navidebug-on</a>. If the website switches to Debug mode, the embed is working correctly. Debug mode helps you easily identify CSS selectors. Use #navidebug-off to turn it off.</p>
<p><strong>Method 2 (for developers):</strong></p>
<p>Open your browser’s inspect tools, go to the Console tab, and look for a green message: “Using Navi+..”. This message indicates that the code has been embedded successfully.</p>
</details>

***

### 2. Insert a Navi+ Menu at Any Point on Your Website

The code below can be used multiple times on a website with different insertion information (especially the **Embeded ID**, such as SF-123456789). When the website is rendered, the menu will be deployed and displayed at the position where the code is inserted when conditions are met. This menu type is suitable for: Mega menu, Grid, etc.

```html
<!-- Insert the code where the menu SF-123456789 appears. (c) naviplus.io -->
<div class="naviman_app section_naviman_app" id="SF-123456789-container"></div>
<script>(window._navi_setting ||= []).push({
   token: "NAVI123456",
   embed_id: "SF-123456789"
});</script>
&lt;script src="https://live.naviplus.app/start.js" async&gt;&lt;/script&gt;
<!-- Insert the code where the menu SF-123456789 appears -->
```

{% comment %}hint style="info" {% endcomment %} <mark style="color:orange;">Important</mark>**:** The code above uses the sample embed code <mark style="color:orange;">SF-123456789</mark>. Make sure to replace it with your actual menu embed code.
{% comment %}endhint{% endcomment %}
