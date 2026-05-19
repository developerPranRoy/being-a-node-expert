import type { UserRole } from "../../types";

export interface IUser {
  name: string;
  email: string;
  password: string;
  age: number;
  role?: UserRole;
  is_active?: boolean;
}
