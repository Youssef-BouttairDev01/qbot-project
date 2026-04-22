import API from "@/lib/api";

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
}

export async function getAdminUsers(): Promise<AdminUser[]> {
  const res = await API.get("/admin/users");
  return res.data.data;
}

export async function updateUserRole(id: number, role: string): Promise<AdminUser> {
  const res = await API.put(`/admin/users/${id}`, { role });
  return res.data.data;
}

export async function deleteUser(id: number): Promise<void> {
  await API.delete(`/admin/users/${id}`);
}