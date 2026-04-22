import API from "./api";

export type Category = "all" | "starter" | "advanced" | "professional";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  category: "starter" | "advanced" | "professional";
  specs: { label: string; value: string }[];
  featured?: boolean;
  ageRange: string;
  parts: number;
  inStock: boolean;
  stock?: number;
  rating: number;
  reviews: number;
  highlights: string[];
  gallery?: string[];
}

export const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All Systems" },
  { value: "starter", label: "Starter" },
  { value: "advanced", label: "Advanced" },
  { value: "professional", label: "Professional" },
];

// Raw response from backend (matches ProductResource)
interface RawProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  category: "starter" | "advanced" | "professional";
  specs?: { label: string; value: string }[] | null;
  featured?: boolean;
  ageRange: string;
  parts: number;
  inStock: boolean;
  stock?: number;
  rating: number;
  reviews: number;
  highlights?: string[] | null;
  gallery?: string[] | null; // ✅ added
}

// Map backend response to frontend types, ensuring arrays
function mapProduct(raw: RawProduct): Product {
  return {
    id: raw.id,
    name: raw.name,
    tagline: raw.tagline,
    description: raw.description,
    price: raw.price,
    oldPrice: raw.oldPrice,
    image: raw.image,
    category: raw.category,
    specs: Array.isArray(raw.specs) ? raw.specs : [],
    featured: raw.featured,
    ageRange: raw.ageRange,
    parts: raw.parts,
    inStock: raw.inStock,
    stock: raw.stock,
    rating: raw.rating,
    reviews: raw.reviews,
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    gallery: Array.isArray(raw.gallery) ? raw.gallery : [],
  };
}

export async function getProducts(params?: {
  category?: Category;
  search?: string;
  sort?: string;
  per_page?: number;
}) {
  const response = await API.get("/products", {
    params: {
      ...params,
      category: params?.category === "all" ? undefined : params?.category,
    },
  });
  const rawProducts = response.data.data as RawProduct[];
  return rawProducts.map(mapProduct);
}

export async function getProductBySlug(slug: string) {
  const response = await API.get(`/products/${slug}`);
  const raw = response.data.data as RawProduct;
  return mapProduct(raw);
}