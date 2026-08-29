# TicketNow - Frontend (Astro)

Este es el frontend moderno de **TicketNow**, migrado desde un proyecto legacy con HTML y Tailwind. Utiliza **Astro** para un renderizado súper rápido, pre-renderizado de páginas estáticas e hidratación parcial, lo cual es ideal para plataformas de compra de boletos con alta concurrencia.

También integra una base de datos local utilizando **Prisma** con SQLite (o tu RDBMS preferido) para gestionar dinámicamente Eventos, Noticias y Mercadería.

## Características Principales

- **Arquitectura Basada en Componentes**: UI modular y fácil de mantener.
- **Rutas Dinámicas**: Sistema de rutas para `/eventos/[id]` y `/noticias/[id]`.
- **Lógica de Estado Cliente**: Manejo del Carrito, Inventarios en la Tienda (con advertencias de stock), y Pasarela de Pago sin depender de librerías grandes (usando Vanilla JS).
- **Modo Oscuro Integrado**: Soporte total para Dark Mode con animaciones fluidas y colores en gradiente.
- **Integración con Prisma ORM**: Permite extraer los datos del lado del servidor.

## Scripts Disponibles

Dentro del directorio del proyecto, puedes correr:

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia el servidor local en `localhost:4321`     |
| `npm run build`           | Compila el sitio para producción                 |
| `npm run preview`         | Pre-visualiza la compilación localmente          |
| `npm run astro`           | Corre comandos de la CLI de Astro                |

## Configuración de Prisma (Base de Datos)

1. Inicializa y asegúrate de tener instaladas las dependencias: `npm install`
2. Genera los tipos de Prisma (importante para Typescript): `npx prisma generate`
3. Si hiciste cambios en el archivo `schema.prisma`, empújalos a la BD: `npx prisma db push`
4. Puedes explorar la base de datos localmente usando: `npx prisma studio`

## Guía de Estructura de Directorios

- `src/pages/`: Aquí se definen las rutas de la página. (Ej. `index.astro`, `tienda.astro`)
- `src/components/Sections/`: Grandes bloques estructurales. (Ej. `Header`, `Footer`, `Hero`)
- `src/components/Ui/`: Componentes reutilizables de UI. (Ej. `EventoCard`, `ProductoCard`)
- `prisma/`: Aquí vive el archivo `schema.prisma` y la base de datos `dev.db`.
- `public/`: Assets estáticos (imágenes, fuentes, videos) que se sirven directamente a los clientes sin compilación.

## Despliegue

La plataforma se puede exportar en formato de sitio estático (SSG) o con Server Side Rendering (SSR) modificando el archivo `astro.config.mjs` y añadiendo un adaptador adecuado (Vercel, Netlify, Node). Para SSG, simplemente corre `npm run build` y sube el contenido del directorio `dist/` a tu servidor.
