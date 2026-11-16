---
description: Overview of Navi+ menu types and their corresponding deploy methods — Sticky, Slide, and Section menus.
layout: default
permalink: /docs/publish/publish-overview/
title: Publish overview — Menu types & deploy methods
---
# Publish Overview — Menu Types & Deploy Methods

Navi+ menus are divided into 3 deploy groups, determined automatically by the menu type (`menu_kind`):

| Group | Menu types | Method |
|---|---|---|
| **Sticky** | Bottom Tab Bar, Mobile Header, Floating Button | App Embeds (Shopify) or `<head>` code (Global) → enable toggle |
| **Slide** | Context Slide | App Embeds / `<head>` → enable toggle → configure trigger |
| **Section** | Top Tab Bar, Category Grid, Desktop Mega Menu | Insert/Replace (CSS Selector) and/or App Block (Shopify) |

---

## Two markets: Shopify vs. Global

| Step | Shopify | Global (WordPress, Squarespace, Webflow...) |
|---|---|---|
| Embed code | Enable in **App Embeds** (Theme Editor) — no code paste needed | Paste `<script>` into website `<head>` |
| Token | Not needed — Shopify OAuth handles it | Required — `token: "NAVI123456"` in script |
| App Block | Available (Shopify only) — Method 2 for Section menus | Not available |

> **Wix:** If you installed the Navi+ app from the Wix App Market, embedding is automatic — Navi+ injects `start.js` for you through the Wix Embedded Script, so you **don't paste any code**. Authentication and billing are handled through Wix. Only self-managed platforms (WordPress, Squarespace, Webflow, Magento, custom sites) need the manual `<script>` paste above.

---

## General flow

```
1. Design menu (Design + Setting)
        ↓
2. Open Publish modal
        ↓
3. Embed code into website (once only)
   - Shopify: App Embeds in Theme Editor
   - Global: paste <script> into <head>
        ↓
4. Enable "Publish this menu" toggle
        ↓
5. (Optional) Configure device, page display, URL filter
        ↓
6. Save → menu is live
```

> Step 3 (embedding code) only needs to be done **once per website**. Subsequent menus only need steps 4 onward.
