export interface User {
  id: string;
  email: string;
  password: string;
  name: string | null;
  role: "USER" | "ADMIN";
  createdAt: Date;
  updatedAt: Date;
}
