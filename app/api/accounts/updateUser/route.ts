import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function PUT(req: Request) {
  const { email, nombre, apellido } = await req.json();

  if (!email) {
    return NextResponse.json(
      { message: "El email es obligatorio para actualizar los datos." },
      { status: 400 }
    );
  }

  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const userIndex = users.findIndex((u: any) => u.email === email && u.bit_status);

  if (userIndex === -1) {
    return NextResponse.json(
      { message: "Usuario no encontrado o eliminado." },
      { status: 404 }
    );
  }

  if (nombre) users[userIndex].nombre = nombre;
  if (apellido) users[userIndex].apellido = apellido;

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return NextResponse.json(
    { message: "Datos actualizados correctamente." },
    { status: 200 }
  );
}