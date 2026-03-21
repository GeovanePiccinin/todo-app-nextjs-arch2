import { compare } from "bcryptjs";
import { findUserByEmail } from "../infra/repositories/user.repository";

interface LoginInput {
  email: string;
  password: string;
}

export async function loginService(
  input: LoginInput,
): Promise<{ userId: string }> {
  const user = await findUserByEmail(input.email);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValid = await compare(input.password, user.password);

  if (!isValid) {
    throw new Error("Invalid credentials");
  }

  return { userId: user.id };
}
