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

- `ALLOWED_ORIGIN` — dominio(s) del sitio, separados por coma (ej. `https://pagina-lavaseco.vercel.app`). En Vercel también se acepta automáticamente `https://$VERCEL_URL`.
- `DESTINATION_EMAIL` — correo destino de los mensajes
- `RESEND_API_KEY` / `RESEND_FROM_EMAIL` — o bien `SMTP_*`

El mapa de Inicio usa **Leaflet + OpenStreetMap** (sin API key).

## Build

```bash
npm run build
npm run typecheck
```
