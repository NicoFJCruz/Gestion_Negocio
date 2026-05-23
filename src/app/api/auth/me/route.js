import { verificarToken } from "@/lib/auth";

export async function GET(request) {
  const usuario = verificarToken(request);

  if (!usuario) {
    return Response.json(
      { mensaje: "No autorizado" },
      { status: 401 }
    );
  }

  return Response.json({
    mensaje: "Usuario autenticado",
    usuario,
  });
}