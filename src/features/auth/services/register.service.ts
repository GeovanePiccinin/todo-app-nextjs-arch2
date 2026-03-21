import { hash } from "bcryptjs";
import {
  createUser,
  findUserByEmail,
} from "../infra/repositories/user.repository";

interface RegisterInput {
  email: string;
  password: string;
  name?: string;
}

export async function registerService(
  input: RegisterInput,
): Promise<{ userId: string }> {
  const existing = await findUserByEmail(input.email);

  if (existing) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hash(input.password, 10);

  const user = await createUser({
    email: input.email,
    password: hashedPassword,
    name: input.name,
  });

  return { userId: user.id };
}
