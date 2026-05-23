import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export function generarToken(usuario) {
  return jwt.sign(
    {
      id: usuario.id,
      rol: usuario.rol,
      email: usuario.email,
    },
    JWT_SECRET,
    {
      expiresIn: "8h",
    }
  );
}

export function verificarToken(request) {
  const authorization = request.headers.get("authorization");

  if (!authorization) {
    return null;
  }

  const token = authorization.replace("Bearer ", "");

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}