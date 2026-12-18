
"use client";

import { useState } from "react";
import { questions } from "../../lib/questions";
import { supabase } from "../../lib/supabase";

export default function EditorPage() {
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState("");
  const [slug, setSlug] = useState("");

  function updateAnswer(index, value) {
    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }));
  }

  async function saveProfile() {
    if (!name.trim()) {
      setMessage("Escribe tu nombre primero.");
      return;
    }

    if (!supabase) {
      setMessage("Falta configurar Supabase.");
      return;
    }

    const profileSlug =
      name.trim().toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Math.random().toString(36).slice(2, 7);

    const { error } = await supabase
      .from("profiles")
      .insert({
        slug: profileSlug,
        name: name.trim(),
        answers,
      });

    if (error) {
      setMessage("No se pudo guardar: " + error.message);
      return;
    }

    setSlug(profileSlug);
    setMessage("¡Tu perfil se guardó correctamente!");
  }

  function exportPDF() {
    window.print();
  }

  return (
    <main>
      <section className="hero">
        <h1>ABOUT ME ♡</h1>
        <p>¡Este espacio es tuyo! Cuenta tu historia.</p>
      </section>

      <section className="panel">
        <h2>Mi perfil</h2>

        <label>¿Cómo te llamas?</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Escribe tu nombre"
        />

        <h2>Mis 120 preguntas</h2>

        {questions.map((question, index) => (
          <div className="question" key={index}>
            <label>
              {index + 1}. {question}
            </label>

            <textarea
              rows={2}
              value={answers[index] || ""}
              onChange={(e) =>
                updateAnswer(index, e.target.value)
              }
              placeholder="Escribe tu respuesta..."
            />
          </div>
        ))}

        <button onClick={saveProfile}>
          Guardar mi perfil
        </button>

        {" "}

        <button onClick={exportPDF}>
          Exportar PDF
        </button>

        {message && <p>{message}</p>}

        {slug && (
          <p>
            Tu enlace:
            <br />
            <a href={`/p/${slug}`}>
              {`/p/${slug}`}
            </a>
          </p>
        )}
      </section>
    </main>
  );
}
