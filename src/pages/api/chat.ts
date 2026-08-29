import type { APIRoute } from 'astro';
import { prisma } from '../../lib/prisma';

export const GET: APIRoute = async ({ cookies }) => {
    try {
        const userToken = cookies.get('userId')?.value;
        const userId = userToken ? parseInt(userToken) : null;

        const mensajes = await prisma.mensajeChat.findMany({
            take: 50,
            orderBy: { fecha: 'asc' },
            include: {
                usuario: {
                    select: { username: true }
                }
            }
        });

        const formatted = mensajes.map((m: any) => ({
            id: m.id,
            mensaje: m.texto,
            fecha: m.fecha,
            usuario: m.usuario,
            isMine: userId === m.usuarioId
        }));

        return new Response(JSON.stringify(formatted), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Error fetching chat' }), { status: 500 });
    }
};

export const POST: APIRoute = async ({ request, cookies }) => {
    try {
        const userToken = cookies.get('userId')?.value;
        if (!userToken) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

        const body = await request.json();
        if (!body.mensaje) return new Response(JSON.stringify({ error: 'Mensaje requerido' }), { status: 400 });

        const newMsg = await prisma.mensajeChat.create({
            data: {
                texto: body.mensaje,
                usuarioId: parseInt(userToken)
            }
        });

        return new Response(JSON.stringify(newMsg), {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Error saving chat' }), { status: 500 });
    }
};
