export type Post = {
  id: string;
  content: string;
  author: string;
  mediaType: "IMAGE" | "VIDEO" | null;
  mediaUrl: string | null;
  createdAt: string;
};

export type MeResponse = {
  authenticated: boolean;
  author: string | null;
  authors: [string, string];
  question: string;
};
