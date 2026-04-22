import API from "@/lib/api";

export interface ProductFormData {
  name: string;
  tagline?: string;
  description: string;
  price: number;
  old_price?: number | null;
  image: string;
  category: string;
  featured?: boolean;
  age_range?: string;
  parts?: number;
  in_stock: boolean;
  stock: number;
  rating?: number;
  reviews_count?: number;
  specs?: { label: string; value: string }[];
  highlights?: string[];
  gallery?: string[];
}

export interface AdminProduct extends ProductFormData {
  id: string;
  slug: string;
  created_at?: string;
  updated_at?: string;
}

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const response = await API.get("/admin/products");
  return response.data.data;
}

export async function createProduct(data: ProductFormData): Promise<AdminProduct> {
  // Send arrays as-is – the backend will handle JSON casting
  const response = await API.post("/admin/products", data);
  return response.data.data;
}

export async function updateProduct(id: string, data: Partial<ProductFormData>): Promise<AdminProduct> {
  const response = await API.put(`/admin/products/${id}`, data);
  return response.data.data;
}

export async function deleteProduct(id: string): Promise<void> {
  await API.delete(`/admin/products/${id}`);
}