import { prisma } from './src/lib/prisma';

async function main() {
    console.log("Limpiando DB (opcional, ya se hizo reset)...");

    console.log("Creando usuarios...");
    const admin = await prisma.usuario.create({
        data: {
            nombre: 'Administrador',
            username: 'admin',
            email: 'admin@ticketnow.com',
            password: 'admin',
            rol: 'admin',
            esVip: true,
        }
    });

    const vip = await prisma.usuario.create({
        data: {
            nombre: 'Usuario VIP',
            username: 'vip',
            email: 'vip@ejemplo.com',
            password: 'vip',
            rol: 'cliente',
            esVip: true,
        }
    });

    const user = await prisma.usuario.create({
        data: {
            nombre: 'Usuario Normal',
            username: 'user',
            email: 'user@ejemplo.com',
            password: 'user',
            rol: 'cliente',
            esVip: false,
        }
    });

    console.log("Creando eventos...");
    await prisma.evento.createMany({
        data: [
            {
                titulo: 'Concierto Shakira',
                descripcion: 'Gira mundial de Shakira, con todos sus grandes éxitos.',
                fecha: new Date('2026-11-20T20:00:00Z'),
                lugar: 'Estadio Olímpico Atahualpa, Quito',
                precio: 120.00,
                imagenUrl: 'https://images.unsplash.com/photo-1540039155732-6761b54f6cce?auto=format&fit=crop&q=80',
                activo: true
            },
            {
                titulo: 'Aventura - Tour Cerrando Ciclos',
                descripcion: 'El último tour de Aventura en Ecuador.',
                fecha: new Date('2026-12-15T21:00:00Z'),
                lugar: 'Estadio Modelo, Guayaquil',
                precio: 85.00,
                imagenUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80',
                activo: true
            },
            {
                titulo: 'Coldplay - Music of the Spheres',
                descripcion: 'El increíble show inmersivo llega a Ecuador.',
                fecha: new Date('2027-02-10T19:30:00Z'),
                lugar: 'Estadio Rodrigo Paz Delgado, Quito',
                precio: 150.00,
                imagenUrl: 'https://images.unsplash.com/photo-1470229722913-7c092db62220?auto=format&fit=crop&q=80',
                activo: true
            }
        ]
    });

    console.log("Creando noticias...");
    await prisma.noticia.createMany({
        data: [
            {
                titulo: '¡Coldplay confirma fecha en Quito!',
                contenido: 'La banda británica ha anunciado oficialmente su concierto en la capital ecuatoriana para 2027.',
                imagenUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80',
                activo: true
            },
            {
                titulo: 'Nuevos beneficios para usuarios VIP',
                contenido: 'Si adquieres la suscripción VIP, ahora tendrás acceso al chat de Carpool exclusivo y cupones de descuento.',
                imagenUrl: 'https://images.unsplash.com/photo-1522158637959-30385a09e0aa?auto=format&fit=crop&q=80',
                activo: true
            }
        ]
    });

    console.log("Creando mercancía...");
    await prisma.mercancia.createMany({
        data: [
            {
                titulo: 'Hoodie Oficial - Coldplay',
                descripcion: 'Buzo de algodón premium con capucha de la gira mundial.',
                precio: 45.00,
                categoria: 'Ropa',
                tallas: 'S,M,L,XL',
                colores: '#000000',
                activo: true
            },
            {
                titulo: 'Gorra TicketNow Snapback',
                descripcion: 'Protege tu estilo en cada concierto con visera plana.',
                precio: 18.50,
                categoria: 'Accesorios',
                tallas: 'Única',
                colores: '#000000,#ffffff',
                activo: true
            },
            {
                titulo: 'Pulsera Luminosa LED TN',
                descripcion: 'Pulsera audiorítmica para eventos masivos.',
                precio: 5.00,
                categoria: 'Accesorios',
                tallas: 'Ajustable',
                colores: '#7c3aed,#10b981',
                activo: true
            },
            {
                titulo: 'Poster Oficial Shakira Gira',
                descripcion: 'Poster holográfico edición limitada numerada.',
                precio: 10.00,
                categoria: 'Coleccionables',
                tallas: null,
                colores: null,
                activo: true
            }
        ]
    });

    console.log("Creando preguntas frecuentes...");
    await prisma.preguntaFrecuente.createMany({
        data: [
            {
                pregunta: '¿Cómo compro entradas?',
                respuesta: 'Debes registrarte, iniciar sesión, y explorar los eventos disponibles. Luego, añade al carrito y procesa el pago.',
                activo: true
            },
            {
                pregunta: '¿Cuáles son los métodos de pago aceptados?',
                respuesta: 'Aceptamos tarjetas de crédito, débito y transferencias bancarias de las principales entidades.',
                activo: true
            },
            {
                pregunta: '¿Qué es el pase VIP (Fan Base)?',
                respuesta: 'El pase VIP te da acceso a beneficios exclusivos como cupones de mercancía, acceso al Chat Carpool para coordinar transporte, y preventa de boletos.',
                activo: true
            }
        ]
    });

    console.log("Seeding completado exitosamente.");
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
