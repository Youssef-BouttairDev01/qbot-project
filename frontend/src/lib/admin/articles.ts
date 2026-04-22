import API from "@/lib/api";

export interface AdminArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  author_role: string;
  date: string;
  read_time: string;
  image: string;
  tags: string[];
  emoji?: string;
}

export interface ArticleFormData {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  author_role: string;
  date: string;
  read_time: string;
  image: string;
  tags: string[];
  emoji?: string;
}

export async function getAdminArticles(): Promise<AdminArticle[]> {
  const res = await API.get("/admin/articles");
  return res.data.data;
}

export async function createArticle(data: ArticleFormData): Promise<AdminArticle> {
  const res = await API.post("/admin/articles", data);
  return res.data.data;
}

export async function updateArticle(id: number, data: Partial<ArticleFormData>): Promise<AdminArticle> {
  const res = await API.put(`/admin/articles/${id}`, data);
  return res.data.data;
}

export async function deleteArticle(id: number): Promise<void> {
  await API.delete(`/admin/articles/${id}`);
}