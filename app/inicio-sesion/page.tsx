"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUser, getCurrentUser } from "@/services/userService"; // getCurrentUser debe devolver el usuario actual si hay sesión

export default function InicioSesionPage() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Verificar si ya hay sesión activa
    const checkSession = async () => {
      const user = await getCurrentUser();
      if (user) {
        alert(`Ya estás con tu sesión iniciada 😎`);
        router.push("/"); // Redirige al home si hay sesión
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await loginUser({ correo, contrasena });
      setLoading(false);

      if (!result) {
        alert("Ocurrió un error, intentalo de nuevo ❌");
        return;
      }

      const { data, error } = result;

      if (error) {
        alert("Usuario no encontrado o contraseña incorrecta ❌");
      } else {
        alert(`¡Bienvenido ${data[0].nombre}! 🎉`);
        router.push("/"); // Redirige al inicio
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
      alert("Error inesperado, inténtalo más tarde ⚠️");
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
      <h2>Iniciar sesión</h2>
      <form
        onSubmit={handleLogin}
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
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Cargando..." : "Iniciar sesión"}
        </button>
        <button type="button" onClick={() => router.push("/")}>
          Ir al inicio 🏠
        </button>
      </form>
    </div>
  );
}