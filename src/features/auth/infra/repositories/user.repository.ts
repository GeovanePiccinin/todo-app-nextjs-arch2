import { prisma } from "@/server/db/prisma";
import type { User } from "../../domain/entities/user.entity";

interface CreateUserInput {
  email: string;
  password: string;
  name?: string;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const user = await prisma.user.create({
    data: input,
  });

  return user;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { email },
  });
}
