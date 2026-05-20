"use client";
import { useRef, useState } from "react";
type Props = { author: string; onPosted: () => void };
export function ComposeBox({ author, onPosted }: Props) {
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }
  function clearFile() {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() && !file) return;
    setError("");
    setLoading(true);
    try {
      const form = new FormData();
      form.append("content", content);
      if (file) form.append("media", file);
      const res = await fetch("/api/posts", { method: "POST", body: form });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "No se pudo publicar");
        return;
      }
      setContent("");
      clearFile();
      onPosted();
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }
  const isVideo = file?.type.startsWith("video/");
  return (
    <form className="compose" onSubmit={handleSubmit}>
      {" "}
      <div className="compose-inner">
        {" "}
        <div className="compose-avatar">
          {author.charAt(0).toUpperCase()}
        </div>{" "}
        <div className="compose-body">
          {" "}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="¿Qué pasó hoy?"
            className="compose-input"
            rows={2}
            maxLength={2000}
          />{" "}
          {preview && (
            <div className="compose-preview">
              {" "}
              {isVideo ? (
                <video src={preview} className="preview-media" muted />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */ <img
                  src={preview}
                  alt=""
                  className="preview-media"
                />
              )}{" "}
              <button
                type="button"
                className="preview-remove"
                onClick={clearFile}
              >
                {" "}
                ×{" "}
              </button>{" "}
            </div>
          )}{" "}
          {error && <p className="field-error">{error}</p>}{" "}
          <div className="compose-actions">
            {" "}
            <label className="compose-attach">
              {" "}
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4"
                onChange={handleFileChange}
                className="sr-only"
              />{" "}
              📷 Foto / 📢 Audio{" "}
            </label>{" "}
            <button
              type="submit"
              className="btn-primary btn-sm"
              disabled={loading || (!content.trim() && !file)}
            >
              {" "}
              {loading ? "..." : "Publicar"}{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </form>
  );
}
