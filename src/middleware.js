import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(request) {
  const token = request.headers
    .get("authorization")
    ?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json(
      { mensaje: "Token no enviado" },
      { status: 401 }
    );
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return NextResponse.next();
  } catch {
    return NextResponse.json(
      { mensaje: "Token invalido o expirado" },
      { status: 401 }
    );
  }
}

export const config = {
  matcher: [
    "/api/productos/:path*",
    "/api/almacenes/:path*",
    "/api/operaciones/:path*",
  ],
};