
/**
 * Datos iniciales del curso y sus asignaturas.
 * El curso tiene 1000 horas en total, independientemente del calendario lectivo.
 */

export const COURSE_NAME =
  '1º RAE · Realización de Proyectos de Audiovisuales y Espectáculos';

export const INITIAL_SUBJECTS = [
  { name: 'Regiduría', hours: 133 },
  { name: 'Medios técnicos', hours: 200 },
  { name: 'Cine', hours: 133 },
  { name: 'Tele', hours: 166 },
  { name: 'Montaje', hours: 166 },
  { name: 'Proyecto', hours: 35 },
  { name: 'Inglés', hours: 67 },
  { name: 'IPE', hours: 100 },
] as const;

export const COURSE_TOTAL_HOURS = INITIAL_SUBJECTS.reduce(
  (sum, subject) => sum + subject.hours,
  0,
);

export const INITIAL_COURSES = [
  { name: COURSE_NAME, totalHours: COURSE_TOTAL_HOURS },
] as const;
