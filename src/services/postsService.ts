import axios from 'axios';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPosts(): Promise<Post[]> {
  const resp = await axios.get<Post[]>(POSTS_URL, { timeout: 5000 });
  return resp.data;
}

export function groupPostsByUser(posts: Post[]) {
  const grouped: Record<number, Post[]> = {};
  for (const p of posts) {
    if (!grouped[p.userId]) grouped[p.userId] = [];
    grouped[p.userId].push(p);
  }
  return grouped;
}

export async function getGroupedPosts() {
  const posts = await fetchPosts();
  return groupPostsByUser(posts);
}
