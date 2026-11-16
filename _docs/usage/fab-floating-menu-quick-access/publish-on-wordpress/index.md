---
description: Publish a Navi+ Floating Button on WordPress with the Navi+ plugin. The Floating Button is a sticky menu — once published in the editor it appears site-wide automatically.
layout: default
permalink: /docs/usage/fab-floating-menu-quick-access/publish-on-wordpress/
title: Publish on WordPress
---
# Publish on WordPress

A **Floating Button** (FAB) is a **sticky** menu — it floats above the page (typically a corner) and stays put as visitors scroll. On WordPress, the Navi+ plugin renders it site-wide automatically; you do not paste any code or shortcode.

> Other platforms (Wix, Squarespace, Webflow, custom sites): see [Publish on Wix / Squarespace / Others]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/publish-on-wordpress-woocommerce-wix-others/).

---

## Steps

1. **Install the plugin** — see [Install the Navi+ plugin]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/install-plugin/).
2. **Build your Floating Button** in **Appearance → Naviplus Menu Builder**. See [Floating Button — How to use]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/how-to-use/) for design guidance (single action vs. expandable menu).
3. **Publish the menu** in the editor (status: Published, not Draft).

The Floating Button appears on every page of your WordPress site immediately. No shortcode, no theme edit.

---

## Restricting the Floating Button to specific pages or audiences

Don't disable the plugin's site-wide embed (that turns off the runtime entirely). Scope the Floating Button in the editor:

- **Display rules → URL pattern** — show on `/contact*` only, hide on `/checkout*`, etc.
- **Display rules → Device** — desktop, mobile, or both.
- **Display rules → Visitor state** — logged-in users only, etc.

---

## Mobile tips

- Pick a corner that doesn't conflict with browser UI on mobile (the bottom-right is a safe default; bottom-center can clash with the URL bar on iOS).
- Make sure the Floating Button doesn't overlap a Bottom Tab Bar or chat widget. See [Menu overlapping other elements]({{ site.baseurl }}/docs/troubleshooting/menu-overlapping/).
- If the Floating Button expands into a menu, keep the action list short (3–6 items) — long lists are awkward on touch.

---

## Verify the Floating Button is live

Append `#navidebug-on` to any page URL. The page switches to Navi+ Debug mode if the plugin is wired up. See [Create your first menu — Verify the connection]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/get-started/#4-verify-the-connection).

---

## Related

- [WordPress / WooCommerce — overview]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/)
- [Publish your menus on WordPress]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/publish-menus/)
- [Floating Button — How to use]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/how-to-use/)
