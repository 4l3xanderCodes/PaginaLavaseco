import { CONTACT_INFO } from '../data/lavamaticData';

const WEEKLY_HOURS = [
  {
    id: 'weekdays',
    label: 'Lunes a Viernes',
    value: '09:00 a 19:00 hrs',
    closed: false,
  },
  {
    id: 'saturday',
    label: 'Sábado',
    value: '10:00 a 14:00 hrs',
    closed: false,
  },
  {
    id: 'sunday',
    label: 'Domingo y Festivos',
    value: 'Cerrado',
    closed: true,
  },
] as const;

function getSantiagoBranchStatus(): { isOpen: boolean; label: string } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = hour * 60 + minute;

    const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
    const isSaturday = weekday === 'Sat';

    if (isWeekday && totalMinutes >= 9 * 60 && totalMinutes < 19 * 60) {
      return { isOpen: true, label: 'Abierto ahora · Cierra a las 19:00 hrs' };
    }
    if (isSaturday && totalMinutes >= 10 * 60 && totalMinutes < 14 * 60) {
      return { isOpen: true, label: 'Abierto ahora · Cierra a las 14:00 hrs' };
    }
    if (isWeekday && totalMinutes < 9 * 60) {
      return { isOpen: false, label: 'Cerrado ahora · Abre hoy a las 09:00 hrs' };
    }
    if (isSaturday && totalMinutes < 10 * 60) {
      return { isOpen: false, label: 'Cerrado ahora · Abre hoy a las 10:00 hrs' };
    }
    return { isOpen: false, label: 'Cerrado ahora · Próxima apertura lunes 09:00 hrs' };
  } catch {
    return { isOpen: false, label: 'Horario habitual de sucursal' };
  }
}

export function HorariosView() {
  const status = getSantiagoBranchStatus();

  return (
    <div id="vista-horarios">
      <section className="bg-surface/75 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Horarios de atención
            </h1>
            <p className="font-body text-body-md text-on-surface max-w-xl mx-auto text-pretty">
              Planifica la entrega o retiro de tus prendas en nuestra sucursal de{' '}
              {CONTACT_INFO.addressFull}.
            </p>
          </div>

          <div className="w-full max-w-2xl mx-auto">
            <article className="rounded-2xl bg-surface border border-outline-variant p-6 sm:p-8 shadow-md flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-title-lg text-primary"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Jornada semanal
                    </h2>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Atención presencial continuada
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full bg-primary-container text-on-primary-container font-label text-label-sm px-3 py-1 font-semibold">
                  San Martín 91
                </span>
              </div>

              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg border px-4 py-3 font-label text-label-md ${
                  status.isOpen
                    ? 'bg-success-container border-success/20 text-on-success-container'
                    : 'bg-surface-alt border-outline-variant text-on-surface-variant'
                }`}
              >
                {status.label}
              </div>

              <div className="flex flex-col divide-y divide-outline-variant">
                {WEEKLY_HOURS.map((row) => (
                  <div
                    key={row.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <span
                      className={`font-label text-label-lg ${
                        row.closed ? 'text-on-surface-variant' : 'text-on-surface'
                      }`}
                    >
                      {row.label}
                    </span>
                    <span
                      className={
                        row.closed
                          ? 'font-label text-label-md text-on-surface-variant'
                          : 'font-body text-body-lg text-primary-hover font-semibold tabular-nums'
                      }
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-surface-alt border border-outline-variant p-4 flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Recordar traer ticket a la hora de retirar.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary hover:bg-primary-hover text-on-primary hover:text-surface font-label text-label-lg px-5 py-3 shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>Cómo llegar</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
