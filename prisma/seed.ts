import { loadEnvConfig } from '@next/env';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import { INITIAL_COURSES, INITIAL_SUBJECTS } from './seed-data';

loadEnvConfig(process.cwd());

const INITIAL_RANKS = [
  { name: 'Friki', minAbsencePercentage: '0.00' },
  { name: 'Nini junior', minAbsencePercentage: '2.00' },
  { name: 'Nini', minAbsencePercentage: '5.00' },
  { name: 'Desempleado', minAbsencePercentage: '10.00' },
  { name: 'Unemployed Final Boss', minAbsencePercentage: '12.00' },
  { name: 'Estás gg bro, next', minAbsencePercentage: '15.00' },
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
        where: { minAbsencePercentage: rank.minAbsencePercentage },
        update: { name: rank.name },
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

