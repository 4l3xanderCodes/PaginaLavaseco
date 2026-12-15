# Lavaseco Lavamatic

Sitio web de Lavaseco Lavamatic Ltda. (React + TypeScript + Vite) con API serverless de contacto en Vercel.

## Estructura

```text
├── api/contact.ts              # POST /api/contact (Resend o SMTP)
├── src/                        # Frontend React
│   ├── components/
│   ├── data/
│   └── lib/submitContact.ts    # Cliente del formulario
├── index.html
├── vite.config.ts
└── .env.example
```

## Desarrollo local

```bash
npm install
npm run dev
```

Para probar el endpoint juntos al front:

```bash
npx vercel dev
```

## Variables de entorno

Copia `.env.example` y configúralas también en Vercel:

- `ALLOWED_ORIGIN` — dominio del sitio (ej. `https://www.lavasecolavamatic.cl`)
- `DESTINATION_EMAIL` — `lavasecolavamatic@gmail.com`
- `RESEND_API_KEY` / `RESEND_FROM_EMAIL` — o bien `SMTP_*`
- `VITE_GOOGLE_MAPS_API_KEY` — mapa interactivo en Inicio (si falta, usa fallback con enlace a Google Maps)

## Build

```bash
npm run build
npm run typecheck
```
