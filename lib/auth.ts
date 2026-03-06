import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import prisma from "@/lib/prisma"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,      // 30 días (en segundos)
    updateAge: 60 * 60 * 24,            // renueva la sesión cada 24 horas
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5                    // cache de 5 minutos
    }
  }
})