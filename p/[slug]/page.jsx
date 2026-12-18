
import { supabase } from "../../../lib/supabase";
import { questions } from "../../../lib/questions";
import { notFound } from "next/navigation";

export default async function ProfilePage({ params }) {
  const { slug } = params;

  if (!supabase) {
    return <main>La conexión con Supabase no está configurada.</main>;
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !profile) {
    notFound();
  }

  return (
    <main>
      <section className="hero">
        <h1>ABOUT ME ♡</h1>
        <h2>{profile.name}</h2>
        <p>Esta es mi historia.</p>
      </section>

      <section className="panel">
        <h2>Mis respuestas</h2>

        {questions.map((question, index) => (
          <div className="question" key={index}>
            <h3>
              {index + 1}. {question}
            </h3>
            <p>
              {profile.answers?.[index] || "Sin respuesta"}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
