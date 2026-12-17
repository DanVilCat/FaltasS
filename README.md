# Faltas

Calculadora de faltas de asistencia por asignatura y adaptada a **1º del ciclo superior de Realización de Proyectos de Audiovisuales y Espectáculos** (IES de Sant Joan d'Alacant, curso 2026-2027).

Construida con **Next.js 16**, **React 19**, **Prisma 7 / PostgreSQL** y empaquetado móvil con **Tauri v2**.

## Asignaturas y horas

| Asignatura | h/semana |
|---|---|
| Regiduría | 4 |
| Medios técnicos | 6 |
| Cine | 4 |
| Tele | 5 |
| Montaje | 5 |
| Proyecto | 1 |

La app trabaja con horas **totales** por asignatura (el límite de faltas es el 15 %). Las horas semanales se convierten en totales con el calendario lectivo real:
`horas totales = horas semanales × días lectivos / 5`.

- Asignaturas y horas semanales: [`prisma/seed-data.ts`](prisma/seed-data.ts)
- Calendario (inicio, fin, festivos, vacaciones): [`prisma/school-calendar.ts`](prisma/school-calendar.ts)


