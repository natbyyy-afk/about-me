
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1>ABOUT ME</h1>

        <p className="subtitle">
          Un espacio para contar tu historia,
          guardar tus recuerdos y compartir quién eres.
        </p>

        <Link className="button" href="/editor">
          Crear mi página
        </Link>
      </section>

      <section className="panel">
        <h2>Tu historia, a tu manera</h2>

        <p>
          Responde preguntas, personaliza tu perfil
          y comparte tu página con un enlace único.
        </p>
      </section>
    </main>
  );
}
