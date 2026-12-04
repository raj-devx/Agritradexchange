import type { Post } from "./types";
import { POSTS_1 } from "./posts-1";
import { POSTS_2 } from "./posts-2";

export type { Post, PostSection } from "./types";

export const POSTS: Post[] = [...POSTS_1, ...POSTS_2].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
