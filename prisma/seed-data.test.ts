
import { describe, expect, it } from 'vitest';
import {
  COURSE_TOTAL_HOURS,
  INITIAL_SUBJECTS,
} from './seed-data';

describe('seed-data', () => {
  it('tiene las horas asignadas a cada asignatura', () => {
    expect(Object.fromEntries(INITIAL_SUBJECTS.map((s) => [s.name, s.hours]))).toEqual({
      Regiduría: 133,
      'Medios técnicos': 200,
      Cine: 133,
      Tele: 166,
      Montaje: 166,
      Proyecto: 35,
      Inglés: 67,
      IPE: 100,
    });
  });

  it('el total del curso es de 1000 horas', () => {
    expect(COURSE_TOTAL_HOURS).toBe(1000);
  });

  it('el total del curso coincide con la suma de las asignaturas', () => {
    expect(COURSE_TOTAL_HOURS).toBe(
      INITIAL_SUBJECTS.reduce((sum, s) => sum + s.hours, 0),
    );
  });
});
