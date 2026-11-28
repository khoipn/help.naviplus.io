---
description: 'Pubblica un Navi+ Floating Button (Floating Action Button) su WordPress con il plugin Navi+. Il Floating Button è un menu appiccicoso: una volta pubblicato nell''editor, appare automaticamente su tutto il sito.'
lang: it
layout: default
permalink: /it/docs/usage/fab-floating-menu-quick-access/publish-on-wordpress/
title: Pubblica su WordPress
---
# Pubblica su WordPress

A **Floating Button (Floating Action Button)** è un **menu appiccicoso** — fluttua sopra la pagina (tipicamente in un angolo) e rimane fermo mentre i visitatori scorrono. Su WordPress, il plugin Navi+ lo rende automaticamente visibile su tutto il sito; non è necessario incollare alcun codice o shortcode.

> Altre piattaforme (Wix, Squarespace, Webflow, siti personalizzati): vedere [Pubblica su Wix / Squarespace / Altri]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/publish-on-wordpress-woocommerce-wix-others/).

---

## Passi

1. **Installa il plugin** — vedere [Installa il plugin Navi+]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/install-plugin/).
2. **Crea il tuo Floating Button** in **Aspetto → Naviplus Menu Builder**. Vedi [Floating Button — Come usare]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/how-to-use/) per indicazioni sul design (azione singola vs. menu espandibile).
3. **Pubblica il menu** nell'editor (stato: Pubblicato, non Bozza).

Il Floating Button appare immediatamente su ogni pagina del tuo sito WordPress. Nessun shortcode, nessuna modifica del tema.

---

## Limitare il Floating Button a pagine o pubblici specifici

Non disabilitare l'inserimento del plugin su tutto il sito (questo disattiva completamente il runtime). Definisci il Floating Button nell'editor:

- **Regole di visualizzazione → Modello URL** — mostra solo su `/contact*`, nascondi su `/checkout*`, ecc.
- **Regole di visualizzazione → Dispositivo** — desktop, mobile, o entrambi.
- **Regole di visualizzazione → Stato del visitatore** — solo utenti con accesso, ecc.

---

## Suggerimenti per mobile

- Scegli un angolo che non confligga con l'interfaccia del browser su mobile (il basso a destra è un predefinito sicuro; il basso al centro può scontrarsi con la barra degli URL su iOS).
- Assicurati che il Floating Button non sovrapponga una Bottom Tab Bar o un widget di chat. Vedi [Menu che sovrappongono altri elementi]({{ site.baseurl }}/docs/troubleshooting/menu-overlapping/).
- Se il Floating Button si espande in un menu, mantieni l'elenco delle azioni breve (3–6 elementi) — elenchi lunghi sono scomodi al tocco.

---

## Verifica che il Floating Button sia attivo

Aggiungi `#navidebug-on` a qualsiasi URL di pagina. La pagina passa alla modalità Debug di Navi+ se il plugin è configurato. Vedi [Crea il tuo primo menu — Verifica la connessione]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/get-started/#4-verify-the-connection).

---

## Correlati

- [WordPress / WooCommerce — panoramica]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/)
- [Pubblica i tuoi menu su WordPress]({{ site.baseurl }}/docs/integrations/wordpress-woocommerce/publish-menus/)
- [Floating Button — Come usare]({{ site.baseurl }}/docs/usage/fab-floating-menu-quick-access/how-to-use/)
