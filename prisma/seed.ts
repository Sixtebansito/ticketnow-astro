import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Seed initial Admin user
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@ticketnow.com' },
    update: {},
    create: {
      email: 'admin@ticketnow.com',
      username: 'admin',
      passwordHash: 'admin123', // In a real app, hash this
      nombre: 'Administrador Principal',
      esAdmin: true,
      esVip: false
    }
  });
  console.log({ admin });

  // Seed FAQs
  const faq1 = await prisma.preguntaFrecuente.upsert({
    where: { id: 1 },
    update: {},
    create: {
      pregunta: '¿Cómo puedo descargar mis tickets?',
      respuesta: 'Puedes descargar tus tickets en la sección "Mis Entradas" de tu perfil una vez que el pago haya sido aprobado.',
      activo: true
    }
  });
  
  const faq2 = await prisma.preguntaFrecuente.upsert({
    where: { id: 2 },
    update: {},
    create: {
      pregunta: '¿Qué pasa si mi transferencia es rechazada?',
      respuesta: 'Si tu transferencia es rechazada, recibirás un correo electrónico con los detalles. Puedes volver a intentar el pago desde tu perfil.',
      activo: true
    }
  });
  
  console.log('FAQs seeded', { faq1, faq2 });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
