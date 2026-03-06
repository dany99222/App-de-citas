import z from "zod";

export const shemaRegister = z
  .object({
    name: z
      .string()
      .trim()
      .min(5, { message: "El nombre debe tener minimo 5 caracteres" }),
    email: z.email({ message: "Correo no valido" }),
    password: z
      .string()
      .min(8, "El password debe tener al menos 8 caracteres")
      .regex(/[a-z]/, "Debe contener al menos una letra minúscula")
      .regex(/[A-Z]/, "Debe contener al menos una letra mayúscula")
      .regex(/[0-9]/, "Debe contener al menos un número"),
    confirmedPassword: z
      .string()
      .min(8, "El password debe tener al menos 8 caracteres"),
  })
  .refine((data) => data.password === data.confirmedPassword, {
    message: "Passwords no son iguales",
    path: ["confirmedPassword"],
  });

export type typeRegister = z.infer<typeof shemaRegister>;
