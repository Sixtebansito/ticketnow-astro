import { PrismaClient } from '@prisma/client';
import { PrismaMssql } from '@prisma/adapter-mssql';

const connectionString = `Server=localhost,1433;Database=master;User Id=sa;Password=MiloOreo06;Encrypt=true;TrustServerCertificate=true;`;
const adapter = new PrismaMssql(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@ticketnow.com' },
    update: {},
    create: {
      nombre: 'Administrador',
      username: 'admin',
      email: 'admin@ticketnow.com',
      password: 'admin',
      rol: 'admin',
    },
  });
  console.log('Usuario admin creado exitosamente:', admin);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
