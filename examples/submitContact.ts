/**
 * Ejemplo de consumo del endpoint POST /api/contact
 * desde un componente React + TypeScript.
 *
 * Incluye el campo honeypot `website` (debe permanecer vacío).
 */

export interface ContactFormData {
  nombre: string;
  telefono: string;
  correo: string;
  mensaje: string;
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
}

export async function submitContact(
  data: ContactFormData
): Promise<ContactApiResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...data,
      // Honeypot: no mostrar en UI; dejar siempre vacío
      website: '',
    }),
  });

  const result = (await response.json()) as ContactApiResponse;

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'No se pudo enviar el mensaje.');
  }

  return result;
}

/*
Uso en un componente:

import { FormEvent, useState } from 'react';
import { submitContact } from '../examples/submitContact';

function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    try {
      const result = await submitContact({
        nombre: String(form.get('nombre') ?? ''),
        telefono: String(form.get('telefono') ?? ''),
        correo: String(form.get('correo') ?? ''),
        mensaje: String(form.get('mensaje') ?? ''),
      });
      setStatus(result.message);
      e.currentTarget.reset();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Error al enviar');
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <input name="nombre" required maxLength={100} />
      <input name="telefono" required maxLength={20} />
      <input name="correo" type="email" required maxLength={120} />
      <textarea name="mensaje" required maxLength={1500} />
      // Campo honeypot oculto (no visible para usuarios)
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />
      <button type="submit">Enviar</button>
      {status && <p>{status}</p>}
    </form>
  );
}
*/
