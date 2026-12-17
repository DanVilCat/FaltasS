/**
 * Calendario lectivo del curso 2026-2027 para ciclos formativos (FP) en
 * Sant Joan d'Alacant (San Juan de Alicante).
 *
 * Fuentes:
 *  - Resolución de 15/06/2026 de la Dirección General de Centros Docentes
 *    (DOGV núm. 10387, 18/06/2026): inicio, fin, vacaciones y festivos
 *    autonómicos.
 *  - Festivo local de Sant Joan d'Alacant (14/09/2026).
 *
 * IMPORTANTE: los días no lectivos que aprueba el Consejo Escolar Municipal
 * son distintos en cada localidad. Los de Alicante capital (7 y 21 dic, 22-24
 * mar, 9 abr...) NO aplican a Sant Joan d'Alacant. Si el instituto tiene
 * algún día no lectivo más, añádelo en EXTRA_NON_LECTIVE_DAYS.
 */

export type DateRange = readonly [start: string, end: string];

export const COURSE_START = '2026-09-09';
export const COURSE_END = '2027-06-18';

/** Festivos autonómicos no lectivos (Resolución, apartado quinto). */
export const REGIONAL_HOLIDAYS: readonly string[] = [
  '2026-10-09', // Día de la Comunitat Valenciana
  '2026-10-12', // Fiesta Nacional de España
  '2026-12-08', // Inmaculada Concepción
  '2027-03-19', // San José
];

/** Periodos de vacaciones (Resolución, apartado cuarto), ambos inclusive. */
export const VACATION_RANGES: readonly DateRange[] = [
  ['2026-12-22', '2027-01-06'], // Navidad
  ['2027-03-25', '2027-04-05'], // Pascua
];

/** Festivos locales de Sant Joan d'Alacant dentro del curso. */
export const LOCAL_HOLIDAYS: readonly string[] = [
  '2026-09-14', // Fiesta local (el 24/06/2027 cae fuera del curso)
];

/** Días no lectivos extra aprobados por el Consejo Escolar Municipal o el centro. */
export const EXTRA_NON_LECTIVE_DAYS: readonly string[] = [];

const DAY_MS = 24 * 60 * 60 * 1000;

function toUtcMs(isoDate: string): number {
  const [year, month, day] = isoDate.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

function isWeekend(ms: number): boolean {
  const day = new Date(ms).getUTCDay();
  return day === 0 || day === 6;
}

/**
 * Devuelve las fechas lectivas (lunes a viernes) entre start y end, ambos
 * inclusive, descartando festivos, vacaciones y días no lectivos.
 */
export function listLectiveDays(
  start: string = COURSE_START,
  end: string = COURSE_END,
  options: {
    holidays?: readonly string[];
    vacations?: readonly DateRange[];
  } = {},
): string[] {
  const holidays = new Set(
    options.holidays ?? [
      ...REGIONAL_HOLIDAYS,
      ...LOCAL_HOLIDAYS,
      ...EXTRA_NON_LECTIVE_DAYS,
    ],
  );
  const vacations = (options.vacations ?? VACATION_RANGES).map(
    ([from, to]) => [toUtcMs(from), toUtcMs(to)] as const,
  );

  const days: string[] = [];
  for (let ms = toUtcMs(start); ms <= toUtcMs(end); ms += DAY_MS) {
    if (isWeekend(ms)) continue;
    const iso = new Date(ms).toISOString().slice(0, 10);
    if (holidays.has(iso)) continue;
    if (vacations.some(([from, to]) => ms >= from && ms <= to)) continue;
    days.push(iso);
  }
  return days;
}

export function countLectiveDays(): number {
  return listLectiveDays().length;
}

/** Semanas lectivas equivalentes (días lectivos / 5). */
export function lectiveWeeks(): number {
  return countLectiveDays() / 5;
}

/** Horas totales de una asignatura según sus horas semanales y el calendario real. */
export function totalHoursFromWeekly(weeklyHours: number): number {
  return Math.round((weeklyHours * countLectiveDays()) / 5);
}
