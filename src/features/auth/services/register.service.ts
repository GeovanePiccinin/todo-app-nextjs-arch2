import { prisma } from "@/server/db/prisma";
import { hash } from "bcryptjs";

interface RegisterInput {
  email: string;
  password: string;
  name?: string;
}

interface RegisterResult {
  userId: string;
}

export async function registerService(
  input: RegisterInput,
): Promise<RegisterResult> {
  const passwordHash = await hash(input.password, 10);

  const result = await prisma.$transaction(async (tx) => {
    const existingUser = await tx.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new Error("User already exists");
    }
    const user = await tx.user.create({
      data: {
        email: input.email,
        password: passwordHash,
        name: input.name ?? null,
      },
    });

    /**
     * Cria organização default
     */
    const organization = await tx.organization.create({
      data: {
        name: input.name ?? "Personal",
      },
    });

    /**
     * Cria membership (ESSENCIAL)
     */
    await tx.membership.create({
      data: {
        userId: user.id,
        organizationId: organization.id,
        role: "ADMIN",
      },
    });

    return {
      userId: user.id,
    };
  });

  return result;
}
