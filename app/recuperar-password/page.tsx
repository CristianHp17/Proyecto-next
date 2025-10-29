"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { resetPassword } from "@/services/userService";

export default function RecuperarPasswordPage() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [nuevaContrasena, setNuevaContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nuevaContrasena !== confirmarContrasena) {
      alert("Las contraseñas no coinciden ❌, vuelve a escribirlas");
      return;
    }

    setLoading(true);

    try {
      const result = await resetPassword({ correo, contrasena: nuevaContrasena });
      setLoading(false);

      if (!result) {
        alert("Ocurrió un error inesperado ❌");
        return;
      }

      const { error } = result;

      if (error) {
        alert("Usuario no encontrado ❌");
      } else {
        alert("¡Tu contraseña ha sido cambiada con éxito! 🔒✨");
        router.push("/"); // redirige al inicio
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
      alert("Error al intentar cambiar la contraseña, inténtalo más tarde ⚠️");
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
      <h2>Recuperar contraseña</h2>
      <form
        onSubmit={handleReset}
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
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={nuevaContrasena}
          onChange={(e) => setNuevaContrasena(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirmar nueva contraseña"
          value={confirmarContrasena}
          onChange={(e) => setConfirmarContrasena(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Actualizando..." : "Actualizar contraseña"}
        </button>
        <button type="button" onClick={() => router.push("/")}>
          Ir al inicio 🏠
        </button>
      </form>
    </div>
  );
}