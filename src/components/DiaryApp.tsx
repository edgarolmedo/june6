"use client";

import { useCallback, useEffect, useState } from "react";
import { ComposeBox } from "./ComposeBox";
import { LoginModal } from "./LoginModal";
import { PostCard } from "./PostCard";
import type { MeResponse, Post } from "@/types";

export function DiaryApp() {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadMe = useCallback(async () => {
    const res = await fetch("/api/auth/me");
    const data: MeResponse = await res.json();
    setMe(data);
    return data;
  }, []);

  const loadPosts = useCallback(async (nextCursor?: string | null) => {
    const params = new URLSearchParams();
    if (nextCursor) params.set("cursor", nextCursor);
    const res = await fetch(`/api/posts?${params}`);
    if (!res.ok) return;
    const data = await res.json();
    const mapped: Post[] = data.posts.map((p: Post) => ({
      ...p,
      createdAt: p.createdAt,
    }));
    if (nextCursor) {
      setPosts((prev) => [...prev, ...mapped]);
    } else {
      setPosts(mapped);
    }
    setCursor(data.nextCursor);
    setHasMore(!!data.nextCursor);
  }, []);

  useEffect(() => {
    (async () => {
      const data = await loadMe();
      if (data.authenticated) await loadPosts();
      setLoading(false);
    })();
  }, [loadMe, loadPosts]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setPosts([]);
    setCursor(null);
    await loadMe();
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Borrar esta entrada?")) return;
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleRefresh() {
    await loadPosts();
  }

  async function handleLoadMore() {
    if (!cursor || loadingMore) return;
    setLoadingMore(true);
    await loadPosts(cursor);
    setLoadingMore(false);
  }

  if (loading || !me) {
    return (
      <div className="app-loading">
        <span className="loading-heart">♥</span>
      </div>
    );
  }

  if (!me.authenticated || !me.author) {
    return (
      <LoginModal
        question={me.question}
        authors={me.authors}
        onSuccess={async (author) => {
          setMe({ ...me, authenticated: true, author });
          await loadPosts();
        }}
      />
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <span className="header-heart">♥</span>
          <h1>Nuestro diario</h1>
        </div>
        <div className="header-actions">
          <span className="header-user">{me.author}</span>
          <button type="button" className="btn-ghost" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </header>

      <main className="feed">
        {posts.length === 0 ? (
          <div className="feed-empty">
            <p>Aún no hay entradas.</p>
            <p className="feed-empty-sub">Escribe la primera ♥</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentAuthor={me.author!}
              onDelete={handleDelete}
            />
          ))
        )}

        {hasMore && (
          <button
            type="button"
            className="btn-ghost load-more"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            {loadingMore ? "Cargando..." : "Ver más"}
          </button>
        )}
      </main>

      <ComposeBox author={me.author} onPosted={handleRefresh} />
    </div>
  );
}
