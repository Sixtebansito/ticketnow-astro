import type { APIRoute } from 'astro';
import { prisma } from '../lib/prisma';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
    const userToken = cookies.get('userId')?.value;
    if (!userToken) {
        return redirect('/auth?error=Debes+iniciar+sesión+para+solicitar+ser+VIP');
    }

    const userId = parseInt(userToken);

    // Check if a pending or approved request already exists
    const existing = await prisma.solicitudVip.findFirst({
        where: {
            usuarioId: userId,
            estado: {
                in: ['Pendiente', 'Aprobado', 'aprobada', 'pendiente']
            }
        },
        orderBy: {
            fecha: 'desc'
        }
    });

    if (existing) {
        return redirect('/perfil?error=Ya+tienes+una+solicitud+VIP+en+proceso+o+aprobada');
    }

    // Create new request
    await prisma.solicitudVip.create({
        data: {
            usuarioId: userId,
            estado: 'Pendiente',
            fecha: new Date()
        }
    });

    return redirect('/perfil?msg=Tu+solicitud+VIP+ha+sido+enviada+con+éxito');
};
