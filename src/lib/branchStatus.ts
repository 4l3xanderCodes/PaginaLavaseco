export type BranchStatus = { isOpen: boolean; label: string };

const WEEKDAY_KEYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const;

const NEXT_OPENING: Record<string, string> = {
  Mon: 'martes 09:00 hrs',
  Tue: 'miércoles 09:00 hrs',
  Wed: 'jueves 09:00 hrs',
  Thu: 'viernes 09:00 hrs',
  Fri: 'sábado 10:00 hrs',
  Sat: 'lunes 09:00 hrs',
  Sun: 'lunes 09:00 hrs',
};

export function branchStatusFromClock(weekday: string, totalMinutes: number): BranchStatus {
  const day = weekday.slice(0, 3);
  const isWeekday = (WEEKDAY_KEYS as readonly string[]).includes(day);
  const isSaturday = day === 'Sat';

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

  const when = NEXT_OPENING[day] ?? 'lunes 09:00 hrs';
  return { isOpen: false, label: `Cerrado ahora · Próxima apertura ${when}` };
}

export function getSantiagoBranchStatus(now: Date = new Date()): BranchStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((part) => part.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? '0');
    const normalizedHour = hour === 24 ? 0 : hour;
    return branchStatusFromClock(weekday, normalizedHour * 60 + minute);
  } catch {
    return { isOpen: false, label: 'Horario habitual de sucursal' };
  }
}
