import { PrismaClient } from '@prisma/client';
import { PrismaMssql } from '@prisma/adapter-mssql';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

let prisma: PrismaClient;

if (!globalForPrisma.prisma) {
  const config = {
    server: 'localhost',
    port: 1433,
    user: 'sa',
    password: 'MiloOreo06',
    database: 'TicketsDB',
    options: {
      encrypt: true,
      trustServerCertificate: true
    }
  };
  const adapter = new PrismaMssql(config);
  globalForPrisma.prisma = new PrismaClient({ adapter });
}

prisma = globalForPrisma.prisma;

export { prisma };

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
