# LS Beach Lab — Sitio Web

Sitio web personal de **Leobardo Sanabria / LS Beach Lab** construido con [Astro](https://astro.build).

## Instalación

```bash
npm install
npm run dev      # servidor local → http://localhost:4321
npm run build    # genera carpeta dist/ para producción
npm run preview  # previsualiza el build
```

## Estructura

```
src/
├── data/
│   └── config.ts       ← ✏️  EDITAR AQUÍ: teléfono, precios, planes, textos
├── components/
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── CredBar.astro
│   ├── About.astro
│   ├── Session.astro
│   ├── Pricing.astro
│   ├── Gallery.astro
│   ├── Process.astro
│   ├── CTAFinal.astro
│   └── Footer.astro
├── layouts/
│   └── Layout.astro    ← head, meta tags, scripts globales
├── styles/
│   └── global.css      ← variables de color, tipografía, botones
└── pages/
    └── index.astro     ← ensambla todos los componentes
public/
└── images/             ← todas las fotos y logos
```

## Cambios frecuentes

| Qué cambiar | Archivo |
|---|---|
| Teléfono WhatsApp | `src/data/config.ts` → `SITE.whatsapp` |
| Precios | `src/data/config.ts` → `PLANS` |
| Paquetes | `src/data/config.ts` → `PACKAGES` |
| Logros / stats | `src/data/config.ts` → `LOGROS` |
| Fotos | Reemplazar en `public/images/` con el mismo nombre |
| Colores | `src/styles/global.css` → `:root` variables |
