import { compare } from "bcryptjs";
import { findUserByEmail } from "../infra/repositories/user.repository";

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResult {
  success: boolean;
  userId?: string;
}

export async function loginService(input: LoginInput): Promise<LoginResult> {
  const user = await findUserByEmail(input.email);

  if (!user) {
    return { success: false };
  }

  const isValid: boolean = await compare(input.password, user.password);

  if (!isValid) {
    return { success: false };
  }

  return {
    success: true,
    userId: user.id,
  };
}
