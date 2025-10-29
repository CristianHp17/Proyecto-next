"use client";
import { useState } from "react";
import Link from "next/link";

export default function TestFlujo() {
  const pasos = [
    { id: 1, nombre: "Registro de Usuario", url: "/registro" },
    { id: 2, nombre: "Inicio de Sesión", url: "/inicio-sesion" },
    { id: 3, nombre: "Recuperar Contraseña", url: "/recuperar-password" },
    { id: 4, nombre: "Actualizar Datos", url: "/actualizar-datos" },
    { id: 5, nombre: "Eliminar Cuenta", url: "/eliminar-cuenta" },
  ];

  const [estado, setEstado] = useState<{ [key: number]: boolean }>({});

  const togglePaso = (id: number) => {
    setEstado({ ...estado, [id]: !estado[id] });
  };

  return (
    <main style={{ padding: 20, textAlign: "center" }}>
      <h1>Checklist de Flujo Completo</h1>
      <p>Abre cada página y realiza la acción. Marca OK cuando funcione correctamente.</p>
      <ul style={{ listStyle: "none", padding: 0, maxWidth: 600, margin: "0 auto" }}>
        {pasos.map(p => (
          <li key={p.id} style={{ marginBottom: 15, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>
              {p.id}. {p.nombre} — <Link href={p.url}><a style={{ color: "blue" }}>Ir a {p.nombre}</a></Link>
            </span>
            <button
              onClick={() => togglePaso(p.id)}
              style={{
                backgroundColor: estado[p.id] ? "#22c55e" : "#f87171",
                color: "white",
                border: "none",
                padding: "5px 15px",
                borderRadius: 5,
                cursor: "pointer",
              }}
            >
              {estado[p.id] ? "OK ✅" : "Pendiente ❌"}
            </button>
          </li>
        ))}
      </ul>
      {Object.values(estado).every(v => v) && <p style={{ marginTop: 20, color: "#22c55e", fontWeight: "bold" }}>¡Flujo completo probado! 🚀</p>}
    </main>
  );
}