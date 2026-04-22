import API from './api';

export async function subscribeNewsletter(email: string): Promise<{ message: string }> {
  const response = await API.post('/newsletter', { email });
  return response.data;
}