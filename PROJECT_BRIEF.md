# 📄 BRIEF INTEGRAL DEL PROYECTO: TICKETNOW

---

## 1. INFORMACIÓN GENERAL DEL PROYECTO

| Campo | Detalle |
| :--- | :--- |
| **Nombre del Producto** | **TicketNow** (Nombre en paquete: `cosmic-conjunction`) |
| **Versión Actual** | `0.0.1` (Fase de Producción / SSR Ready) |
| **Tipo de Aplicación** | Plataforma Web Full-Stack de Ticketing, E-commerce, Membresías VIP y Comunidad |
| **Entorno de Ejecución** | Node.js `>= 22.12.0` |
| **Arquitectura** | SSR (Server-Side Rendering) con Astro + Prisma ORM + PostgreSQL Serverless |
| **Proveedor de BD** | PostgreSQL (Neon Database Serverless Cloud) |
| **Hosting / Target** | Vercel Serverless (`@astrojs/vercel`) |

---

## 2. RESUMEN EJECUTIVO (EXECUTIVE SUMMARY)

**TicketNow** es un ecosistema digital de boletería moderna concebido para eventos de alta concurrencia (conciertos, festivales y espectáculos en vivo), complementado de forma integral con:
1. **Tienda de mercancía oficial:** Venta de souvenirs, ropa y accesorios con control de inventario por tallas.
2. **Membresías VIP:** Planes de suscripción recurrente con beneficios de acceso preferencial y descuentos.
3. **Servicios de valor agregado para fans:** Comunidad de **CarPool** en tiempo real, parqueaderos seguros con código QR, pases digitales NFC y alianzas bancarias.
4. **Panel de control administrativo (`/admin`):** Gestión integral de eventos, validación y aprobación de pedidos y membresías, auditoría y control de usuarios.

### Antecedentes y Evolución Tecnológica
El proyecto fue migrado desde una solución previa (maquetación básica en HTML/Tailwind plano y backend legacy en Python/Flask con hashes `pbkdf2:sha256`) hacia una arquitectura moderna con **Astro 5+**, **Tailwind CSS v4** y **Prisma ORM**, permitiendo tiempos de carga ultrarrápidos, tipado estricto con TypeScript, hidratación parcial de componentes y soporte de autenticación híbrida con retrocompatibilidad.

---

## 3. OBJETIVOS DEL PROYECTO

### Objetivos Comerciales
* **Conversión Ágil:** Reducir la fricción de compra de entradas mediante un flujo de carrito intuitivo y adaptable en dispositivos móviles.
* **Fidelización y Recurrencia:** Crear un flujo de ingresos recurrente mediante membresías VIP ($10 y $30 mensuales) con beneficios exclusivos.
* **Monetización Cruzada:** Venta simultánea de boletos, merchandising oficial (ropa, accesorios, coleccionables) y servicios conexos (parqueadero, buses interprovinciales).

### Objetivos Técnicos
* **Alto Rendimiento en Picos de Tráfico:** Despliegue en modo SSR sobre Edge/Serverless (Vercel) para absorber oleadas masivas de usuarios en preventas de conciertos.
* **Seguridad Robusta:** Cifrado de contraseñas con algoritmo `scrypt`, sesiones firmadas mediante HMAC SHA-256 (JWT-like) en cookies `httpOnly`, y middleware estricto con control de acceso basado en roles (RBAC).
* **Experiencia de Usuario Fluida:** Dark Mode nativo, navegación sin recarga completa mediante `ClientRouter` (Astro View Transitions) y modales interactivos.

---

## 4. PÚBLICO OBJETIVO (BUYER PERSONAS)

1. **El Fan Asistente a Conciertos:** Busca comprar entradas en segundos, elegir localidades (General, VIP, Platino), guardar boletos digitales en su dispositivo móvil y coordinar transporte seguro.
2. **El Miembro VIP / Fan Frecuente:** Suscriptor que busca acceso preferente sin filas, descuentos en mercancía oficial y acceso al espacio exclusivo TicketAPP / Carpool.
3. **El Administrador / Organizador:** Encargado de publicar fechas de conciertos, definir rangos de precios de boletos, controlar inventario de productos, autorizar solicitudes VIP y auditar transacciones.

---

## 5. ARQUITECTURA TÉCNICA Y STACK

* **Framework:** `astro` (v7.0.2) en modo `output: 'server'`.
* **Motor de Estilos:** `tailwindcss` (v4.3.1) con `@tailwindcss/vite` y soporte directo para directivas `@variant dark`.
* **ORM:** `prisma` y `@prisma/client` (v7.9.1) con adaptadores serverless `@prisma/adapter-pg` y pool de conexiones `pg`.
* **Base de Datos:** PostgreSQL en Neon Database Cloud Serverless.
* **Autenticación:** Implementación nativa en TypeScript (`node:crypto`) con tokens firmados HMAC-SHA256 y hashing de contraseñas en `scrypt` (con fallback de verificación para hashes `pbkdf2` legacy).
* **Gestión de Medios:** Integración con Cloudinary (`cloudinary-upload`) para subida directa de afiches de conciertos y fotos de productos desde el panel de administración.

---

## 6. MODELO DE DATOS (ESQUEMA DE BASE DE DATOS)

El esquema relacional cuenta con 14 entidades modeladas en Prisma:

| Modelo | Descripción | Relaciones Principales |
| :--- | :--- | :--- |
| **`Usuario`** | Usuarios registrados (clientes y administradores). Almacena credenciales, rol (`admin` / `cliente`), estado VIP, fecha y tokens de recuperación. | Pedidos, Carrito, Solicitudes VIP, Auditorías, Mensajes de Chat, Suscripciones. |
| **`Evento`** | Eventos y conciertos activos/inactivos, fecha, lugar, categoría, afiche y descripción. | TipoBoleto (1 a N), CarritoItem, PedidoItem. |
| **`TipoBoleto`** | Categorías y precios de entradas por evento (ej: General $25, VIP $80, Golden $150). | Evento, CarritoItem, PedidoItem. |
| **`Mercancia`** | Catálogo de artículos oficiales (camisetas, buzos, gorras, tazas) con precio y paleta de colores. | InventarioMercancia (1 a N), CarritoItem, PedidoItem. |
| **`InventarioMercancia`** | Control de stock discriminado por talla (ej: S, M, L, XL). | Mercancia. |
| **`Pedido`** | Registro de compras realizadas, total facturado con cargo de servicio (+10%), estado (`Pendiente`, `Aprobado`, `Rechazado`). | Usuario, PedidoItem (1 a N). |
| **`PedidoItem`** | Detalle de artículos comprados en una orden (entradas o productos, cantidad, precio unitario y talla). | Pedido, Evento, Mercancia, TipoBoleto. |
| **`CarritoItem`** | Persistencia opcional en base de datos de elementos del carrito por usuario. | Usuario, Evento, Mercancia, TipoBoleto. |
| **`SolicitudVip`** | Solicitudes enviadas por clientes para activar su suscripción VIP, sujetas a aprobación administrativa. | Usuario. |
| **`Suscripcion`** | Registro de periodos de vigencia de planes de suscripción. | Usuario. |
| **`MensajeChat`** | Mensajes del chat comunitario de **CarPool** entre usuarios. | Usuario. |
| **`Noticia`** | Publicaciones editoriales, notas de prensa y anuncios sobre eventos. | Independiente. |
| **`PreguntaFrecuente`** | Centro de ayuda / preguntas frecuentes (FAQs) con filtrado y estado activo. | Independiente. |
| **`Auditoria`** | Bitácora de operaciones y cambios sensibles en el sistema. | Usuario. |
| **`Configuracion`** | Parámetros dinámicos del sistema (ej: `landing_gif` para banner del Hero). | Independiente. |

---

## 7. MÓDULOS FUNCIONALES DE LA PLATAFORMA

### 7.1. Portal Público y Landing Page (`/`)
* **Hero Dinámico:** Banner con título de impacto, llamada a la acción y GIF/video configurable desde el backend.
* **Buscador Reactivo:** Barra de búsqueda con filtros rápidos que filtra eventos y productos en tiempo real.
* **Sección "Cómo funciona":** Guía ilustrada de 3 pasos (Búsqueda -> Pago Seguro -> Descarga de tickets).
* **Escaparate Destacado:** Carruseles y grillas de eventos vigentes con precio mínimo calculado dinámicamente, noticias recientes y mercancía en tendencia.
* **Modales Globales:**
  * `ModalComprar`: Selector instantáneo de tipos de entrada para añadir al carrito sin salir de la página principal.
  * `ModalDescargar`: Promoción y descarga de la aplicación móvil para iOS y Android con vista simulada de interfaz telefónica.

### 7.2. Cartelera y Detalle de Eventos (`/eventos`, `/eventos/[id]`)
* Listado general de conciertos filtrable por fecha y categoría.
* Ficha de evento con fecha formateada en español, recinto/lugar, selector interactivo de localidades con precios en tiempo real y botón de compra.

### 7.3. Tienda de Mercancía (`/tienda`)
* Catálogo segmentado por categorías (*Ropa*, *Accesorios*, *Coleccionables*).
* Fichas de producto con selector de tallas disponibles obtenidas del inventario en base de datos.
* Detección de stock y selectores de color.

### 7.4. Carrito de Compras y Checkout (`/carrito`)
* Estado en cliente persistido en `localStorage` con contador reactivo en la barra de navegación.
* Cálculo automático de desglose financiero: **Subtotal + Cargo por Servicio (10%) = Total**.
* Pasarela de pago con validación de tarjeta de crédito/débito.
* Conversión automática de pedidos y detección de suscripciones VIP adquiridas en el carrito para actualización de privilegios del usuario.

### 7.5. Ecosistema VIP & TicketAPP (`/precios-vip`)
* **Planes de Membresía:**
  1. *Standard* ($0/mes): Funciones básicas de compra.
  2. *VIP Individual* ($10/mes): Acceso prioritario, descuentos y entrada a TicketAPP.
  3. *Plan Familiar* ($30/mes): 4 cuentas VIP bajo una misma suscripción.
* **Workspace TicketAPP:**
  * *Comunidad CarPool:* Chat interactivo en vivo (`/api/chat`) para conectar a fanáticos que viajan al mismo concierto y compartir transporte.
  * *Pase de Parqueadero Seguro:* Reserva de puestos numerados con vigilancia ($12.00).
  * *Pase Digital Holográfico NFC:* Credencial digital Tap-to-Enter ($25.00).
  * *Paquetes de Transporte Interprovincial:* Buses climatizados desde Guayaquil, Cuenca y Ambato ($35.00).
  * *Convenios Comerciales:* Cupones 2x1 en cines y alianzas bancarias (Produbanco/Banco Pichincha con pagos diferidos sin intereses).

### 7.6. Área del Usuario (`/perfil`, `/informacion-personal`, `/metodos-pago`)
* Próximos eventos con fecha destacada en calendario y código de orden `#ORD-XXX`.
* Simulación de descarga de tickets en formato PDF y exportación a Apple Wallet / Google Pay.
* Tabla de historial de transacciones y compras pasadas.
* Visualización de datos de la cuenta y gestión de métodos de pago.

### 7.7. Autenticación y Recuperación de Cuenta
* Inicio de sesión y registro de clientes con validación de unicidad de username y email.
* Recuperación de contraseña (`/olvide-password`, `/reset-password`) mediante tokens únicos con tiempo de expiración (1 hora).
* Recuperación de usuario (`/recuperar-usuario`).

### 7.8. Panel de Administración (`/admin`)
Acceso restringido a usuarios con `rol: "admin"` verificado por middleware.
* **Dashboard:** Tarjetas con métricas en tiempo real: usuarios registrados, volumen total de ventas aprobadas ($), pedidos pendientes y solicitudes VIP pendientes.
* **Gestor de Aprobaciones (`/admin/aprobaciones`):** Bandeja de pedidos pendientes y solicitudes VIP con opciones de Aprobar / Rechazar en un clic.
* **Gestor de Eventos (`/admin/eventos`):** Creación de nuevos conciertos, carga de afiche con Cloudinary, configuración de localidades de boletos separadas por coma y switch para activar/desactivar visibilidad.
* **Gestor de Mercancía (`/admin/mercancia`):** Alta y edición de productos, stock por tallas y estado activo.
* **Gestor de Noticias (`/admin/noticias`):** Publicación de artículos editoriales y noticias exclusivas.
* **Gestor de Usuarios (`/admin/usuarios`):** Tabla de usuarios con switches rápidos para ascender/degradar privilegios de administrador y otorgar/retirar membresía VIP.
* **Gestor de Preguntas Frecuentes (`/admin/ayuda`):** Publicación y mantenimiento de FAQs.
* **Auditoría (`/admin/auditoria`):** Log de últimas 50 transacciones y últimos 50 usuarios registrados para control de fraude y supervisión operativa.

---

## 8. MAPA DE RUTAS (SITEMAP COMPLETO)

```
/
├── /eventos
│   └── /eventos/[id]
├── /tienda
├── /noticias
│   └── /noticias/[id]
├── /precios-vip
├── /ayuda
├── /carrito
├── /auth (Login y Registro)
├── /logout
├── /olvide-password
├── /reset-password
├── /recuperar-usuario
├── /perfil
├── /informacion-personal
├── /metodos-pago
├── /solicitar-vip (API POST)
├── /api
│   └── /api/chat (API GET / POST)
└── /admin (Protegido por Middleware)
    ├── /admin/aprobaciones
    ├── /admin/eventos
    ├── /admin/mercancia
    ├── /admin/noticias
    ├── /admin/usuarios
    ├── /admin/ayuda
    └── /admin/auditoria
```

---

## 9. SEGURIDAD Y CUMPLIMIENTO

1. **Gestión de Sesiones:** Tokens seguros generados con HMAC-SHA256 y firma criptográfica, transmitidos únicamente en cookies con directivas `httpOnly`, `secure` y `sameSite: 'strict'`.
2. **Defensa de Rutas:** Middleware centralizado en `src/middleware.ts` interceptando todas las rutas `/admin` y `/perfil`. Si el token no es válido o ha expirado, es revocado inmediatamente y se redirige a `/auth`.
3. **Hashing de Credenciales:** Adopción de `scrypt` con parámetros resistentes a ataques por fuerza bruta ($N=32768, r=8, p=1$), manteniendo compatibilidad con los hashes de la versión anterior en Python (`pbkdf2:sha256`).
4. **Protección de Datos:** La base de datos opera bajo SSL obligatorio (`sslmode=require`) sobre infraestructura en la nube de Neon Database.

---

## 10. DIAGNÓSTICO, DEUDA TÉCNICA Y ROADMAP DE MEJORA

| Área | Estado Actual | Oportunidad de Mejora / Siguiente Paso |
| :--- | :--- | :--- |
| **Pasarela de Pagos** | Simulación de formulario en cliente con procesamiento directo en BD. | Integración con pasarelas de pago reales como **Stripe**, **PayPal** o **Payphone** (Ecuador) con webhooks de confirmación. |
| **Generación de Tickets** | Alerta simulada de descarga de tickets. | Integración con librería PDF (ej. `@react-pdf/renderer` o `pdfkit`) para generar PDFs con **códigos QR dinámicos únicos y criptográficamente firmados**. |
| **Envío de Correos Transaccionales** | Los tokens de reseteo de contraseña se imprimen en consola de desarrollo. | Conectar un proveedor de correos como **Resend**, **SendGrid** o **Amazon SES** para emails de bienvenida, tickets comprados y reset de password. |
| **Chat en Tiempo Real** | Sondeo / Peticiones REST a `/api/chat`. | Migración a WebSockets o Server-Sent Events (SSE) / Supabase Realtime para interacción instantánea sin recarga. |
| **Variables de Entorno** | Claves de conexión en `.env` con fallbacks de desarrollo. | Centralizar variables sensibles (`DATABASE_URL`, `JWT_SECRET`, `PUBLIC_CLOUDINARY_CLOUD_NAME`, `PUBLIC_CLOUDINARY_UPLOAD_PRESET`) en el panel de Vercel. |

---

## 11. GUÍA RÁPIDA DE EJECUCIÓN Y DESPLIEGUE

```bash
# 1. Instalar dependencias
npm install

# 2. Generar el cliente de Prisma
npx prisma generate

# 3. Sincronizar cambios en la base de datos
npx prisma db push

# 4. Iniciar servidor de desarrollo
npm run dev

# 5. Compilar para producción (Vercel)
npm run build
```

---
*Documento preparado para el equipo de desarrollo y gestión de TicketNow.*
