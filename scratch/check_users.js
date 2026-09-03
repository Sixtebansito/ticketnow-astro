import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const users = await prisma.usuario.findMany({
      take: 5
  });
  console.log("Users:", users.map(u => ({ id: u.id, username: u.username, email: u.email, rol: u.rol })));
}
main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
