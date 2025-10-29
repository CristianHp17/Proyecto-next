import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function GET(req: NextRequest) {
  const correo = req.nextUrl.searchParams.get("correo");
  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const user = users.find((u: any) => u.correo === correo && u.bit_status !== false);

  if (!user) {
    return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ user });
}