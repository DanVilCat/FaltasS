import { COURSE_END, COURSE_START, countLectiveDays, totalHoursFromWeekly } from './school-calendar';

/**
 * Datos iniciales del curso y sus asignaturas.
 *
 * La app trabaja con horas TOTALES por asignatura (el límite de faltas es el
 * 15 % de esas horas). Aquí se declaran las horas SEMANALES y se convierten
 * en horas totales usando el calendario lectivo real de Sant Joan d'Alacant
 * (ver `school-calendar.ts`): horas semanales × días lectivos / 5.
 */
export { COURSE_END, COURSE_START };

export const LECTIVE_DAYS = countLectiveDays();

export const COURSE_NAME =
  '1º RAE · Realización de Proyectos de Audiovisuales y Espectáculos';

export const WEEKLY_SUBJECTS = [
  { name: 'Regiduría', weeklyHours: 4 },
  { name: 'Medios técnicos', weeklyHours: 6 },
  { name: 'Cine', weeklyHours: 4 },
  { name: 'Tele', weeklyHours: 5 },
  { name: 'Montaje', weeklyHours: 5 },
  { name: 'Proyecto', weeklyHours: 1 },
  { name: 'Inglés', weeklyHours: 2 },
  { name: 'IPE', weeklyHours: 3 }
] as const;

export const INITIAL_SUBJECTS = WEEKLY_SUBJECTS.map((subject) => ({
  name: subject.name,
  hours: totalHoursFromWeekly(subject.weeklyHours),
}));

/** Suma de las horas de todas las asignaturas: es el total del curso. */
export const COURSE_TOTAL_HOURS = INITIAL_SUBJECTS.reduce(
  (sum, subject) => sum + subject.hours,
  0,
);

export const INITIAL_COURSES = [
  { name: COURSE_NAME, totalHours: COURSE_TOTAL_HOURS },
] as const;
