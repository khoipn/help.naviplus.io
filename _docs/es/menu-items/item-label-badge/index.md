---
description: Cómo establecer etiquetas de texto de elementos, descripciones, divisores e insignias (incluidas las insignias de conteo del carrito) en Navi+.
lang: es
layout: default
permalink: /es/docs/menu-items/item-label-badge/
title: Etiquetas, Descripciones y Insignias
---
# Etiquetas, Descripciones y Insignias

## Texto (etiqueta principal)

El texto principal mostrado en el elemento — lo que los visitantes leen.

**Consejos:**
- Mantenlo corto: 1–3 palabras es ideal para menús móviles.
- Déjalo vacío si deseas un elemento solo con ícono (combina con Diseño de Visualización → Solo Ícono/Imagen).
- Soporta múltiples idiomas — haz clic en **Multi** junto a la etiqueta para agregar traducciones por idioma.

**Ejemplos:** `Home`, `Shop`, `Contact`

---

## Descripción (sub-etiqueta)

Una línea de texto más pequeña debajo del Texto principal — úsala para una nota corta o etiqueta secundaria.

**Ejemplo:** `Call: +1 212 555 0100 | 8AM–9PM`

**Notas:**
- Solo visible cuando el Diseño de Visualización soporta dos líneas (De Arriba a Abajo, De Izquierda a Derecha, etc.).
- Oculto cuando el diseño es Solo Ícono/Imagen o Solo Texto.
- Soporta múltiples idiomas.

---

## Solo ícono (ocultar etiqueta, mostrar ícono)

Para ocultar la etiqueta de Texto y mostrar solo el ícono o imagen, ve a **Diseño → Diseño de Visualización → Solo Ícono/Imagen**.

El campo de Texto aún existe en los datos (para SEO y accesibilidad) pero no se renderiza visualmente.

---

## Agregar Divisor

Habilita **Agregar Divisor** para añadir una línea horizontal debajo del elemento, separándolo del siguiente elemento.

Cuando se habilita, aparecen tres opciones adicionales:

| Opción | Descripción | Plan |
|---|---|---|
| **Tamaño (px)** | Grosor de la línea (predeterminado 1px) | Todos |
| **Tipo** | Estilo de línea: Sólido, Discontinuo, Puntado, Doble | Business / Elite |
| **Color** | Color de la línea (hex) | Todos |
| **Ancho** | Span: Completo, Inset, Bajo texto | Business / Elite |

> Tipo y Ancho aparecen deshabilitados (bloqueados) en el plan Starter.

---

## Agregar Insignia

Habilita **Agregar Insignia** para mostrar un pequeño punto de insignia en la esquina del elemento — útil para etiquetas "New", notificaciones o conteo del carrito.

### Insignia del carrito *(Business / Elite)*

Habilita **"Mostrar insignia (+n) cuando los artículos están en el carrito"** para mostrar automáticamente el número de productos en el carrito.

Perfecto para un elemento de Carrito en la Bottom Tab Bar:
- Carrito vacío → insignia oculta.
- 3 artículos en el carrito → insignia muestra **3**.
