export interface ContactFormData {
  nombre: string;
  telefono: string;
  correo: string;
  mensaje: string;
  /** Honeypot anti-spam: siempre vacío en el cliente */
  website?: string;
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
      nombre: data.nombre,
      telefono: data.telefono,
      correo: data.correo,
      mensaje: data.mensaje,
      website: data.website ?? '',
    }),
  });

  let result: ContactApiResponse;
  try {
    result = (await response.json()) as ContactApiResponse;
  } catch {
    throw new Error('No se pudo interpretar la respuesta del servidor.');
  }

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'No se pudo enviar el mensaje.');
  }

  return result;
}
