"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateUser } from "@/services/userService";

export default function ActualizarDatosPage() {
  const router = useRouter();

  // Estados de los campos del formulario
  const [correo, setCorreo] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellidoPaterno, setApellidoPaterno] = useState("");
  const [apellidoMaterno, setApellidoMaterno] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState(""); // YYYY-MM-DD

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Construimos objeto updates solo con los campos que tengan valor
    const updates: any = {};
    if (nombre) updates.nombre = nombre;
    if (apellidoPaterno) updates.apellido_paterno = apellidoPaterno;
    if (apellidoMaterno) updates.apellido_materno = apellidoMaterno;
    if (telefono) updates.telefono = telefono;
    if (fechaNacimiento) updates.fecha_nacimiento = fechaNacimiento;

    try {
      await updateUser(correo, updates);
      alert("Datos actualizados ✅");
      router.push("/"); // Regresa al inicio
    } catch (error: any) {
      alert("Error al actualizar: " + error.message);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      gap: "10px"
    }}>
      <h2>Actualizar datos</h2>
      <form onSubmit={handleUpdate} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        width: "300px"
      }}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={e => setCorreo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Nombre(s)"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Apellido Paterno"
          value={apellidoPaterno}
          onChange={e => setApellidoPaterno(e.target.value)}
        />
        <input
          type="text"
          placeholder="Apellido Materno"
          value={apellidoMaterno}
          onChange={e => setApellidoMaterno(e.target.value)}
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={e => setTelefono(e.target.value)}
        />
        <input
          type="date"
          placeholder="Fecha de nacimiento"
          value={fechaNacimiento}
          onChange={e => setFechaNacimiento(e.target.value)}
        />
        <button type="submit">Actualizar datos</button>
        <button type="button" onClick={() => router.push("/")}>Ir al inicio 🏠</button>
      </form>
    </div>
  );
}