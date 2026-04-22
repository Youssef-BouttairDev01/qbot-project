import API from "./api";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
  organization?: string | null;
  email_verified_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  organization?: string;
}

export async function login(credentials: LoginCredentials) {
  const response = await API.post("/users/login", credentials);
  const { user, token } = response.data;
  localStorage.setItem("auth_token", token);
  return user as User;
}

export async function register(data: RegisterData) {
  const response = await API.post("/users/register", data);
  const { user, token } = response.data;
  localStorage.setItem("auth_token", token);
  return user as User;
}

export async function logout() {
  await API.post("/users/logout");
  localStorage.removeItem("auth_token");
}

export async function getCurrentUser() {
  const response = await API.get("/users/me");
  // Laravel API Resource returns { data: {...} }
  return response.data.data as User;
}