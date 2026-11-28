---
description: Publicar menús fijos (Bottom Tab Bar, Encabezado móvil, Floating Button) en Navi+ — utilizando App Embeds para Shopify o inyección de scripts para sitios globales.
lang: es
layout: default
permalink: /es/docs/publish/publish-sticky/
title: Publicar fijo — Bottom Tab Bar & Floating Button
---
# Publicar Fijo — Bottom Tab Bar & Floating Button

Aplica a: **Bottom Tab Bar**, **Encabezado Móvil**, **Floating Button / Barra de Soporte**

Los menús fijos son flotantes — siempre aparecen en la pantalla y no están adjuntos a una posición fija del DOM. El método de incrustación es el más simple: activa en todo el sitio a través de un único script.

---

## Shopify — 3 pasos

### Paso 1: Habilitar App Embeds en el Editor de Temas

Ve a **Editor de Temas → App Embeds** y habilita el toggle de Navi+.

- Esto **no cambia el diseño del tema** y se puede desactivar en cualquier momento sin afectar la tienda.
- Solo necesita hacerse **una vez por tienda** — omite este paso para menús posteriores.

### Paso 2: Habilitar "Publicar este menú en modo fijo"

El toggle en la tarjeta de **Paso 2** del modal de Publicar. Habilitar = menú está activo, deshabilitar = oculto del sitio web.

### Paso 3 (opcional): Configurar la visibilidad del dispositivo y la página

Consulta [Filtro de Publicación](/docs/publish/publish-filter/) para más detalles.

---

## Global (WordPress, Squarespace, Webflow...) — 3 pasos

### Paso 1: Pegar el código de incrustación en `<head>`

> **Los usuarios de la aplicación Wix omitan esto** — si instalaste Navi+ desde el Wix App Market, la incrustación es automática y no se necesita pegar código. Salta al Paso 2.

El código se muestra en el modal con un botón de **Copiar**. Pégalo en el `<head>` de tu sitio web:

```html
<script>(window._navi_setting ||= []).push({
  token: "YOUR_NAVI_TOKEN"
});</script>
<script src="https://live.naviplus.app/start.js" async></script>
```

- `token` identifica tu tienda — cada tienda tiene un token único.
- `start.js` se carga de forma asíncrona y no bloquea el renderizado de la página.

### Paso 2: Habilitar "Publicar este menú en modo fijo"

Igual que en Shopify — habilita el toggle.

### Paso 3 (opcional): Configurar la visibilidad del dispositivo y la página

Consulta [Filtro de Publicación](/docs/publish/publish-filter/) para más detalles.

---

## Notas por tipo de menú

| Menú | Restricción |
|---|---|
| Encabezado Móvil | Toggle de escritorio deshabilitado — solo móvil |
| Floating Button / Barra de Soporte | Sin selector de posición (Floating Button tiene su propio posicionamiento en la pestaña Configuración) |
| Bottom Tab Bar | Opciones completas disponibles para móvil + escritorio |

---

## Solución de problemas

**¿El menú no aparece después de habilitar el toggle?**
1. Verifica que App Embeds esté habilitado (Shopify) o que el código de incrustación esté pegado correctamente (Global).
2. Verifica la configuración del dispositivo — **Mostrar menú en móvil** o **Mostrar menú en escritorio** deben estar habilitados.
3. Verifica el filtro de URL — puede estar filtrando la página actual.
4. Recarga el navegador con fuerza (Ctrl+Shift+R) para borrar la caché.
