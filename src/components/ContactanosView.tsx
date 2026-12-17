import { FormEvent, useState } from 'react';
import { submitContact } from '../lib/submitContact';

interface FormValues {
  nombre: string;
  telefono: string;
  correo: string;
  mensaje: string;
  website: string;
}

const INITIAL_VALUES: FormValues = {
  nombre: '',
  telefono: '',
  correo: '',
  mensaje: '',
  website: '',
};

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'error'; message: string }
  | { type: 'success'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactanosView() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nombre = values.nombre.trim();
    const telefono = values.telefono.trim();
    const correo = values.correo.trim();
    const mensaje = values.mensaje.trim();

    if (!nombre || !correo || !mensaje) {
      setStatus({
        type: 'error',
        message: 'Por favor completa nombre, correo y mensaje.',
      });
      return;
    }

    if (nombre.length > 100 || telefono.length > 20 || correo.length > 120 || mensaje.length > 1500) {
      setStatus({
        type: 'error',
        message: 'Uno de los campos supera la longitud máxima permitida.',
      });
      return;
    }

    if (telefono) {
      const phoneDigits = telefono.replace(/\D/g, '');
      if (phoneDigits.length < 7) {
        setStatus({
          type: 'error',
          message: 'Por favor ingresa un número de teléfono válido o déjalo vacío.',
        });
        return;
      }
    }

    if (!EMAIL_PATTERN.test(correo)) {
      setStatus({
        type: 'error',
        message: 'Por favor ingresa un correo electrónico válido.',
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      const result = await submitContact({
        nombre,
        telefono,
        correo,
        mensaje,
        website: values.website,
      });
      setStatus({
        type: 'success',
        message:
          result.message ||
          '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.',
      });
      setValues(INITIAL_VALUES);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'No se pudo enviar el mensaje. Intenta nuevamente.',
      });
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle' });
    }
  };

  const isSubmitting = status.type === 'submitting';

  return (
    <div id="vista-contactanos">
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Contáctanos
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-xl mx-auto text-pretty">
              ¿Tienes dudas sobre el cuidado de una prenda o necesitas una cotización? Escríbenos y te responderemos a la brevedad.
            </p>
          </div>

          <div className="w-full max-w-lg mx-auto">
            <article className="rounded-lg bg-surface border border-outline-variant p-6 sm:p-8 shadow-md">
              <form
                id="contact-form"
                className="flex flex-col gap-5"
                onSubmit={handleSubmit}
                noValidate
              >
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-on-surface">
                    Nombre y apellido
                  </span>
                  <input
                    type="text"
                    name="nombre"
                    required
                    maxLength={100}
                    value={values.nombre}
                    onChange={(e) => handleChange('nombre', e.target.value)}
                    placeholder="Ej. Juan Pérez"
                    disabled={isSubmitting}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-on-surface">
                    Número de teléfono <span className="text-on-surface-variant">(opcional)</span>
                  </span>
                  <input
                    type="tel"
                    name="telefono"
                    inputMode="tel"
                    maxLength={20}
                    value={values.telefono}
                    onChange={(e) => handleChange('telefono', e.target.value)}
                    placeholder="Ej. +56 9 1234 5678"
                    disabled={isSubmitting}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-on-surface">
                    Correo de contacto
                  </span>
                  <input
                    type="email"
                    name="correo"
                    inputMode="email"
                    required
                    maxLength={120}
                    value={values.correo}
                    onChange={(e) => handleChange('correo', e.target.value)}
                    placeholder="correo@ejemplo.com"
                    disabled={isSubmitting}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-on-surface">
                    Comentarios o mensaje
                  </span>
                  <textarea
                    name="mensaje"
                    rows={5}
                    required
                    maxLength={1500}
                    value={values.mensaje}
                    onChange={(e) => handleChange('mensaje', e.target.value)}
                    placeholder="Escribe aquí tu consulta o detalle de prendas..."
                    disabled={isSubmitting}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none transition-colors duration-state-change ease-state-change resize-y"
                  />
                </label>

                {/* Honeypot anti-spam: oculto para usuarios reales */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    height: 0,
                    overflow: 'hidden',
                  }}
                >
                  <label>
                    Sitio web
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => handleChange('website', e.target.value)}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary hover:bg-primary-hover text-on-primary hover:text-surface font-label text-label-lg px-6 py-3 shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Enviando…' : 'Enviar'}</span>
                </button>

                <div
                  id="contact-confirmation"
                  role="status"
                  aria-live="polite"
                  className="min-h-6 text-center"
                >
                  {status.type === 'error' && (
                    <span className="font-label text-label-md text-error">
                      {status.message}
                    </span>
                  )}
                  {status.type === 'success' && (
                    <div className="rounded bg-success-container text-on-success-container px-4 py-2.5 font-label text-label-md">
                      {status.message}
                    </div>
                  )}
                </div>
              </form>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
