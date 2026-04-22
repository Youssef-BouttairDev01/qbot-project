import API from './api';

export interface OrderItem {
  product_id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: number;
  user_id: number;
  subtotal: number;
  tax: number;
  total: number;
  status: string;
  created_at: string;
  items: OrderItem[];
}

export async function createOrder(items: { product_id: string; quantity: number }[]): Promise<{ order: Order; clientSecret: string }> {
  const response = await API.post('/orders', { items });
  return {
    order: response.data.data,
    clientSecret: response.data.clientSecret,
  };
}

export async function getUserOrders(): Promise<Order[]> {
  const response = await API.get('/orders');
  return response.data.data;
}