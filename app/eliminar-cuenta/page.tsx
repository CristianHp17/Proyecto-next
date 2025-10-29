"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteUser } from "@/services/userService";

export default function EliminarCuentaPage() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await deleteUser(correo);
      setLoading(false);

      if (!result) {
        alert("Ocurrió un error inesperado ❌");
        return;
      }

      const { error } = result;

      if (error) {
        alert("Usuario no encontrado ❌");
      } else {
        alert("¡Tu cuenta ha sido eliminada con éxito! 🗑️✨");
        router.push("/"); // Redirige al inicio
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
      alert("Error al intentar eliminar la cuenta, inténtalo más tarde ⚠️");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "10px",
      }}
    >
      <h2>Eliminar cuenta</h2>
      <form
        onSubmit={handleDelete}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          width: "300px",
        }}
      >
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Eliminando..." : "Eliminar cuenta"}
        </button>
        <button type="button" onClick={() => router.push("/")}>
          Ir al inicio 🏠
        </button>
      </form>
    </div>
  );
}