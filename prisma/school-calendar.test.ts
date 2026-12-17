import { describe, expect, it } from 'vitest';
import {
  countLectiveDays,
  lectiveWeeks,
  listLectiveDays,
} from './school-calendar';

describe('school-calendar', () => {
  const days = listLectiveDays();

  it('cuenta 178 días lectivos entre el 9/09/2026 y el 18/06/2027', () => {
    expect(countLectiveDays()).toBe(178);
    expect(lectiveWeeks()).toBeCloseTo(35.6, 5);
  });

  it('empieza y termina en las fechas oficiales', () => {
    expect(days[0]).toBe('2026-09-09');
    expect(days[days.length - 1]).toBe('2027-06-18');
  });

  it.each([
    '2026-09-14', // fiesta local Sant Joan d'Alacant
    '2026-10-09', // Día de la Comunitat Valenciana
    '2026-10-12', // Fiesta Nacional
    '2026-12-08', // Inmaculada
    '2026-12-22', // inicio Navidad
    '2027-01-06', // fin Navidad
    '2027-03-19', // San José
    '2027-03-25', // inicio Pascua
    '2027-04-05', // fin Pascua
    '2026-09-12', // sábado
  ])('%s no es lectivo', (date) => {
    expect(days).not.toContain(date);
  });

  it.each(['2026-12-21', '2027-01-07', '2027-04-06', '2026-12-07'])(
    '%s sí es lectivo (los no lectivos de Alicante capital no aplican)',
    (date) => {
      expect(days).toContain(date);
    },
  );
});
