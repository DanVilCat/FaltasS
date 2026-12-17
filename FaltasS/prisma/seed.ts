import { loadEnvConfig } from '@next/env';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import { INITIAL_COURSES, INITIAL_SUBJECTS } from './seed-data';

loadEnvConfig(process.cwd());

const INITIAL_RANKS = [
  { name: 'Asistente Ejemplar', minAbsencePercentage: '0.00' },
  { name: 'Faltón Principiante', minAbsencePercentage: '2.00' },
  { name: 'Escapista Ocasional', minAbsencePercentage: '5.00' },
  { name: 'Veterano del Pasillo', minAbsencePercentage: '10.00' },
  { name: 'Maestro del Límite', minAbsencePercentage: '15.00' },
  { name: 'Fantasma del Aula', minAbsencePercentage: '25.00' },
  { name: 'Leyenda de las Faltas', minAbsencePercentage: '40.00' },
  { name: 'Entidad Mitológica', minAbsencePercentage: '60.00' },
] as const;

async function main(): Promise<void> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL no está configurada para ejecutar el seed.');
  }

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    for (const course of INITIAL_COURSES) {
      const savedCourse = await prisma.course.upsert({
        where: { name: course.name },
        update: { totalHours: course.totalHours },
        create: {
          name: course.name,
          totalHours: course.totalHours,
        },
      });

      for (const subject of INITIAL_SUBJECTS) {
        await prisma.subject.upsert({
          where: {
            courseId_name: { courseId: savedCourse.id, name: subject.name },
          },
          update: { hours: subject.hours },
          create: {
            name: subject.name,
            hours: subject.hours,
            courseId: savedCourse.id,
          },
        });
      }
    }

    for (const rank of INITIAL_RANKS) {
      await prisma.rank.upsert({
        where: { name: rank.name },
        update: { minAbsencePercentage: rank.minAbsencePercentage },
        create: {
          name: rank.name,
          minAbsencePercentage: rank.minAbsencePercentage,
        },
      });
    }

    console.log(
      `Seed completado: ${INITIAL_COURSES.length} curso, ${INITIAL_SUBJECTS.length} asignaturas y ${INITIAL_RANKS.length} rangos sincronizados.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error('Error ejecutando el seed inicial:', error);
  process.exitCode = 1;
});

