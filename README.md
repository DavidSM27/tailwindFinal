# Tōge Night Club — Landing con Tailwind CSS v4

Landing page de un producto inventado: un club de conducción nocturna por puertos de montaña para coches JDM.
Ejercicio M5 · Pixel Perfect (U5 · Tailwind CSS).

## Tecnología

- React + Vite
- Tailwind CSS v4 con `@tailwindcss/vite`, configuración CSS-first (`@import "tailwindcss"` + `@theme`, **sin `tailwind.config.js`**)

## Cómo arrancarlo

```bash
npm install
npm run dev     # desarrollo
npm run build   # producción
```

## Estructura

```
index.html        → fuentes de Google y tema inicial según el sistema
vite.config.js    → plugin de Tailwind v4
src/index.css     → @import, @custom-variant dark y @theme (tokens + animación)
src/App.jsx       → monta los componentes en orden
src/components/   → un componente por sección (Navbar, Hero, Datos, Ventajas, Rutas, Unete, Footer)
src/main.jsx      → punto de entrada
```

## Decisiones de diseño

- **Sistema de diseño (`@theme`)**: colores propios (`papel`, `tinta`, `asfalto`, `carbon`, `piedra`, `niebla`, `hinomaru`, `neon`, `ambar`), fuentes (`font-display` = Bebas Neue, `font-sans` = Space Grotesk), espaciado con nombre (`py-seccion`) y radio con nombre (`rounded-tarjeta`).
- **Mobile-first**: las clases sin prefijo son para móvil (360px); `sm:` (640px), `md:` (768px) y `lg:` (1024px) van ampliando. Revisado en 360, 768 y 1280px.
- **Flexbox** para cosas en una dimensión (navbar, botones, franja de datos, CTA, footer). **Grid** para cosas en dos dimensiones o columnas (hero 1→2, ventajas 1→3, rutas 1→2→3). No hay posicionamiento absoluto.
- **Modo oscuro**: `@custom-variant dark` con la clase `.dark` en `<html>`. Arranca según `prefers-color-scheme` y se cambia con el botón. Cada color tiene su par `dark:`. El rojo de marca cambia de `hinomaru` (5.2:1 sobre papel) a `neon` (6.1:1 sobre asfalto) para cumplir WCAG AA en ambos temas.
- **Accesibilidad**: `focus-visible:ring-2` en todo lo interactivo, botón de tema de 44px (`size-11`) con `aria-label`, animación solo con `motion-safe:`.
- **Bonus**: animación de entrada con `@keyframes` dentro de `@theme`, registrada como `--animate-entrada` → utilidad `animate-entrada`.

## Declaración de uso de IA

He usado Claude (Anthropic) como asistente para generar la estructura inicial del proyecto y la maquetación con Tailwind, siguiendo la teoría de la U5. He revisado, entendido y ajustado el código: los tokens de `@theme`, los breakpoints, los pares de modo oscuro y los ratios de contraste.
