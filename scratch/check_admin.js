import { prisma } from './src/lib/prisma.js';

async function main() {
  const users = await prisma.usuario.findMany({
      take: 5
  });
  console.log("Users:", users.map(u => ({ id: u.id, username: u.username, email: u.email, rol: u.rol, password: u.password.substring(0, 30) + '...' })));
}
main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
