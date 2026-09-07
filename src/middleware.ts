import { defineMiddleware } from 'astro:middleware';
import { verifyToken } from './lib/auth';
import { prisma } from './lib/prisma';

export const onRequest = defineMiddleware(async (context, next) => {
    // Excluir rutas públicas o estáticas de la validación intensa
    const url = new URL(context.request.url);
    if (url.pathname.startsWith('/_astro') || url.pathname.startsWith('/assets') || url.pathname.includes('.')) {
        return next();
    }

    // Extraer token de sesión
    const token = context.cookies.get('session')?.value;
    let userId = null;
    let rol = null;

    if (token) {
        const payload = await verifyToken(token);
        if (payload && payload.userId) {
            userId = payload.userId;
            rol = payload.rol;
            context.locals.userId = userId;
            context.locals.rol = rol;
            
            // Opcionalmente, puedes buscar al usuario completo si lo necesitas en locals
            // const user = await prisma.usuario.findUnique({ where: { id: userId } });
            // context.locals.user = user;
        } else {
            // Token inválido o expirado
            context.cookies.delete('session', { path: '/' });
            context.cookies.delete('userId', { path: '/' }); // Por si queda la cookie vieja
        }
    } else {
        // Fallback temporal: migración de la cookie antigua
        const legacyId = context.cookies.get('userId')?.value;
        if (legacyId) {
            userId = parseInt(legacyId, 10);
            const user = await prisma.usuario.findUnique({ where: { id: userId } });
            if (user) {
                rol = user.rol;
                context.locals.userId = userId;
                context.locals.rol = rol;
            } else {
                context.cookies.delete('userId', { path: '/' });
            }
        }
    }

    // Proteger rutas /admin
    if (url.pathname.startsWith('/admin')) {
        if (!userId) {
            return context.redirect('/auth');
        }
        if (rol !== 'admin') {
            return context.redirect('/');
        }
    }

    // Proteger ruta /perfil
    if (url.pathname.startsWith('/perfil') && !userId) {
        return context.redirect('/auth');
    }

    return next();
});
