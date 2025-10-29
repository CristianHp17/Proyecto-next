import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 20, textAlign: "center" }}>
      {/* Mensaje de bienvenida */}
      <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#b91c1c", marginBottom: 10 }}>
        ¡Bienvenido al registro de la Cofradía Cazademonio! 👹
      </h1>
      <p style={{ fontSize: "1.3rem", color: "#4b5563", marginBottom: 30 }}>
        ¿Estás listo/a para ser parte de la nueva generación de Hashiras? ⚔️🔥
      </p>

      {/* Logo */}
      <Image
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiYBtWyduqX1RG6x-emtaKzyWm_VXu0kLn0Q&s"
        alt="Logo Demon Slayer"
        width={200}
        height={200}
      />

      {/* Fondo principal */}
      <section style={{ marginTop: 20 }}>
        <Image
          src="https://tierragamer.com/wp-content/uploads/2024/02/demon-slayer-kimetsu-no-yaiba-rumbo-al-entrenamiento-de-los-pilares-critica.webp"
          alt="Fondo principal Demon Slayer"
          width={800}
          height={400}
          priority
        />
      </section>

      {/* Sección de imágenes */}
      <section
        style={{
          marginTop: 40,
          display: "flex",
          gap: 20,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Image
          src="https://a-static.besthdwallpaper.com/nine-pillars-from-demon-slayer-wallpaper-1920x1440-41200_25.jpg"
          alt="Pilares de Kimetsu no Yaiba"
          width={400}
          height={225}
        />
        <Image
          src="https://i.pinimg.com/736x/59/e9/3b/59e93bc90cadbeb36833654bd2650fe9.jpg"
          alt="Demonios Kimetsu no Yaiba"
          width={400}
          height={225}
        />
      </section>

      {/* Navegación */}
      <nav style={{ marginTop: 40, fontSize: "1.1rem" }}>
        <Link href="/registro">Registro</Link> |{" "}
        <Link href="/inicio-sesion">Inicio sesión</Link> |{" "}
        <Link href="/recuperar-password">Recuperar contraseña</Link> |{" "}
        <Link href="/actualizar-datos">Actualizar datos</Link> |{" "}
        <Link href="/eliminar-cuenta">Eliminar cuenta</Link>
      </nav>

      {/* Créditos discretos */}
      <footer style={{ marginTop: 50, fontSize: "0.8rem", color: "#9ca3af" }}>
        © 2025 Cris Hp. Todos los derechos reservados.
      </footer>
    </main>
  );
}