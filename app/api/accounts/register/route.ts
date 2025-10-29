import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function POST(req: NextRequest) {
  const { nombre, apellidoP, apellidoM, correo, telefono, contrasena } = await req.json();
  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (users.find((u: any) => u.correo === correo && u.bit_status !== false)) {
    return NextResponse.json({ message: "El usuario ya existe" }, { status: 400 });
  }

  users.push({ nombre, apellidoP, apellidoM, correo, telefono, contrasena, bit_status: true });
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return NextResponse.json({ message: "Usuario registrado correctamente" });
}