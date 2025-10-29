import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function PUT(req: NextRequest) {
  const { correo, contrasena } = await req.json();
  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const user = users.find((u: any) => u.correo === correo && u.bit_status !== false);
  if (!user) {
    return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
  }

  user.contrasena = contrasena;
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  return NextResponse.json({ message: "Contraseña actualizada" });
}