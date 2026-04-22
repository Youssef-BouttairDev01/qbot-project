import API from "@/lib/api";

export interface AdminOrder {
  id: number;
  user_id: number;
  user_name?: string;
  subtotal: number;
  tax: number;
  total: number;
  status: string;
  created_at: string;
}

export async function getAdminOrders(): Promise<AdminOrder[]> {
  const response = await API.get("/admin/orders");
  return response.data.data;
}

export async function updateOrderStatus(orderId: number, status: string): Promise<AdminOrder> {
  const response = await API.patch(`/admin/orders/${orderId}/status`, { status });
  return response.data.data;
}