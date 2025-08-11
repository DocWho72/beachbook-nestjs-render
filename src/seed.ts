import { DataSource } from 'typeorm';
import { Umbrella } from './umbrella.entity';

const AppDataSource = new DataSource({
  type: process.env.DATABASE_URL ? 'postgres' : 'sqlite',
  url: process.env.DATABASE_URL || undefined,
  database: process.env.DATABASE_URL ? undefined : 'beach.sqlite',
  synchronize: true,
  entities: [Umbrella],
});

async function seed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Umbrella);
  const existing = await repo.count();
  if (existing === 0) {
    for (let r = 1; r <= 3; r++) {
      for (let c = 1; c <= 12; c++) {
        const umb = repo.create({ row: r, col: c, status: 'free' });
        await repo.save(umb);
      }
    }
    console.log('Seeded 36 umbrellas.');
  } else {
    console.log('Seed skipped, umbrellas already exist.');
  }
  await AppDataSource.destroy();
}

seed();
