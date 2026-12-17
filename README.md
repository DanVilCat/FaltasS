# Faltas

Calculadora de faltas de asistencia por asignatura, basada en [carlosOlcina/calculadora-faltas](https://github.com/carlosOlcina/calculadora-faltas) y adaptada a **1º del ciclo superior de Realización de Proyectos de Audiovisuales y Espectáculos** (IES de Sant Joan d'Alacant, curso 2026-2027).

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

El calendario sigue la Resolución de 15/06/2026 de la Dirección General de Centros Docentes (DOGV 10387): clases del 9/09/2026 al 18/06/2027, Navidad del 22/12 al 6/01 y Pascua del 25/03 al 5/04. Si el instituto tiene más días no lectivos, añádelos en `EXTRA_NON_LECTIVE_DAYS` y ejecuta `pnpm db:seed`.

## Requisitos previos

- Node.js 20+ y `pnpm`
- PostgreSQL (o `pnpm db:up` con Docker)
- Para la app móvil: Rust con targets Android, Android Studio (SDK, NDK, JDK 21) / Xcode para iOS

## Modo Web

1. Copia [`.env.example`](.env.example) a `.env` y configúralo.
2. Base de datos:

```bash
pnpm install
pnpm db:up
pnpm db:migrate
pnpm db:seed
```

3. Arranca:

```bash
pnpm dev
# producción
pnpm build && pnpm start
```

Si la app móvil apunta a un dominio concreto, añade orígenes en `CORS_ALLOWED_ORIGINS` dentro de `.env`.

## Modo Móvil (Tauri v2)

1. Copia [`.env.mobile.example`](.env.mobile.example) a `.env.mobile` y define `NEXT_PUBLIC_API_BASE_URL` (emulador Android contra `pnpm dev`: `http://10.0.2.2:3000`).
2. Comandos:

```bash
pnpm mobile:dev
pnpm mobile:android:dev
pnpm mobile:build-frontend
pnpm mobile:android:build
pnpm mobile:ios:init && pnpm mobile:ios:dev && pnpm mobile:ios:build
```

## Tests y Lint

```bash
pnpm test
pnpm lint
```
