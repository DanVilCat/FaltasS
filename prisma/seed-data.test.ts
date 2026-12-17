import { describe, expect, it } from 'vitest';
import {
  COURSE_TOTAL_HOURS,
  INITIAL_SUBJECTS,
  LECTIVE_DAYS,
  WEEKLY_SUBJECTS,
} from './seed-data';

describe('seed-data', () => {
  it('convierte las horas semanales en horas totales con el calendario real', () => {
    for (const weekly of WEEKLY_SUBJECTS) {
      const subject = INITIAL_SUBJECTS.find((s) => s.name === weekly.name);
      expect(subject?.hours).toBe(
        Math.round((weekly.weeklyHours * LECTIVE_DAYS) / 5),
      );
    }
  });

  it('el total del curso es la suma de las asignaturas (25 h/semana)', () => {
    const weekly = WEEKLY_SUBJECTS.reduce((sum, s) => sum + s.weeklyHours, 0);
    expect(weekly).toBe(25);
    expect(COURSE_TOTAL_HOURS).toBe(
      INITIAL_SUBJECTS.reduce((sum, s) => sum + s.hours, 0),
    );
  });

  it('valores esperados con el calendario 2026-2027', () => {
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
    expect(COURSE_TOTAL_HOURS).toBe(1000);
  });
});
