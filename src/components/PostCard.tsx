"use client";

import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import type { Post } from "@/types";

type Props = {
  post: Post;
  currentAuthor: string;
  onDelete: (id: string) => void;
};

export function PostCard({ post, currentAuthor, onDelete }: Props) {
  const isOwn = post.author === currentAuthor;
  const time = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: es,
  });

  return (
    <article className={`post-card ${isOwn ? "own" : "other"}`}>
      <header className="post-header">
        <div className="post-avatar">{post.author.charAt(0).toUpperCase()}</div>
        <div className="post-meta">
          <span className="post-author">{post.author}</span>
          <time className="post-time">{time}</time>
        </div>
        {isOwn && (
          <button
            type="button"
            className="post-delete"
            onClick={() => onDelete(post.id)}
            aria-label="Eliminar post"
          >
            ×
          </button>
        )}
      </header>

      {post.content.trim().length > 0 && (
        <p className="post-content">{post.content}</p>
      )}

      {post.mediaUrl && post.mediaType === "IMAGE" && (
        <div className="post-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.mediaUrl} alt="" className="post-image" loading="lazy" />
        </div>
      )}

      {post.mediaUrl && post.mediaType === "VIDEO" && (
        <div className="post-media">
          <video
            src={post.mediaUrl}
            controls
            playsInline
            className="post-video"
            preload="metadata"
          />
        </div>
      )}
    </article>
  );
}
