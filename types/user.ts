export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  role?: "customer" | "admin";
  createdAt?: string;
  token?: string; // Added token property
}
