"use client";

import { useState } from "react";
import LoginPhoto from "../../public/media/loginphoto.jpeg";

type Props = {
  question: string;
  authors: [string, string];
  onSuccess: (author: string) => void;
};

export function LoginModal({
  question,
  authors,
  onSuccess,
}: Props) {
  const [answer, setAnswer] = useState("");
  const [author, setAuthor] = useState(authors[0]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleDateInput(value: string) {
    const numbers = value.replace(/\D/g, "");
  
    if (numbers.length <= 2) {
      return numbers;
    }
  
    if (numbers.length <= 4) {
      return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
    }
  
    return `${numbers.slice(0, 2)}/${numbers.slice(
      2,
      4
    )}/${numbers.slice(4, 8)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answer,
          author,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "No se pudo entrar");
        return;
      }

      onSuccess(author);
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        

        <div className="modal-heart">♥</div>

        <h1 className="modal-title">
          Nuestro diario
        </h1>

        <p className="modal-sub">
          Solo para nosotros dos
        </p>

        <form
          onSubmit={handleSubmit}
          className="modal-form"
        >
          <label className="field-label">
            ¿Quién eres?
          </label>

          <div className="author-row">
            {authors.map((name) => (
              <button
                key={name}
                type="button"
                className={`author-pill ${
                  author === name ? "active" : ""
                }`}
                onClick={() => setAuthor(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="memory-photo">
          <img
            src= {LoginPhoto.src}
            alt="memory"
            className="memory-image rounded-lg"
          />
        </div>

          <label className="field-label">
            {question}
          </label>

          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Respuesta secreta..."
            className="field-input"
            autoFocus
            required
            autoComplete="off"
          />

          {error && (
            <p className="field-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading
              ? "Entrando..."
              : "Entrar al diario"}
          </button>
        </form>
      </div>
    </div>
  );
}