import API from "./api";

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  emoji?: string;
}

// Raw article from backend (snake_case)
interface RawArticle {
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
  tags: string | string[];
  emoji?: string | null;
}

function mapArticle(raw: RawArticle): Article {
  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    excerpt: raw.excerpt,
    content: raw.content,
    category: raw.category,
    author: raw.author,
    authorRole: raw.author_role,
    date: raw.date,
    readTime: raw.read_time,
    image: raw.image,
    tags: Array.isArray(raw.tags) ? raw.tags : (raw.tags ? JSON.parse(raw.tags) : []),
    emoji: raw.emoji ?? undefined,
  };
}

export async function getArticles(params?: {
  category?: string;
  per_page?: number;
}): Promise<Article[]> {
  const response = await API.get("/articles", { params });
  // Backend returns paginated collection with "data" key
  const rawArticles = response.data.data as RawArticle[];
  return rawArticles.map(mapArticle);
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  const response = await API.get(`/articles/${slug}`);
  // Single resource is also wrapped in "data" by Laravel Resource
  const raw = response.data.data as RawArticle;
  return mapArticle(raw);
}