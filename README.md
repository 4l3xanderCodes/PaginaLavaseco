# PaginaLavaseco

Sitio web de contacto para lavasecolavamatic.

## API de contacto (`POST /api/contact`)

Función serverless para Vercel que recibe el formulario de contacto, valida/sanitiza los datos y envía el correo vía **Resend** o **SMTP (Nodemailer)**.

### Archivos

| Archivo | Descripción |
|---------|-------------|
| `api/contact.ts` | Endpoint serverless tipado (`@vercel/node`) |
| `.env.example` | Plantilla de variables de entorno |
| `examples/submitContact.ts` | Ejemplo de `fetch` desde React + TypeScript |

### Variables de entorno

Copia `.env.example` a `.env.local` (o configúralas en el dashboard de Vercel):

- `ALLOWED_ORIGIN` — dominio `.cl` del frontend
- `DESTINATION_EMAIL` — correo destino de los mensajes
- `RESEND_API_KEY` / `RESEND_FROM_EMAIL` — opción Resend
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — opción SMTP

Si existe `RESEND_API_KEY`, se usa Resend; si no, SMTP.

### Respuestas JSON

```ts
{ ok: boolean; message: string }
```

Códigos: `200`, `400`, `403`, `405`, `429`, `500`.
