import z from "zod";

export const shemaLogin = z.object({
  email: z.email({ message: "Correo no válido" }),
  password: z.string().min(1, "Ingresa tu contraseña"),
})

export type typeLogin = z.infer<typeof shemaLogin>;