import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { generarToken } from "@/lib/auth";

export async function GET() {
  return Response.json(
    { mensaje: "Usa POST para iniciar sesion" },
    { status: 405 },
  );
}

export async function POST(request) {
  try {
    const body = await request.json();

    const usuario = await prisma.usuario.findUnique({
      where: {
        email: body.email,
      },
    });

    if (!usuario) {
      return Response.json(
        { mensaje: "Credenciales invalidas" },
        { status: 401 },
      );
    }

    const passwordCorrecta = await bcrypt.compare(
      body.password,
      usuario.password,
    );

    if (!passwordCorrecta) {
      return Response.json(
        { mensaje: "Credenciales invalidas" },
        { status: 401 },
      );
    }

    const token = generarToken(usuario);

    return Response.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);

    return Response.json(
      { mensaje: "Error interno en login" },
      { status: 500 },
    );
  }
}
