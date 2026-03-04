import z from "zod";

const genderSchema = z.enum(["female", "male", "other"]);
export const ShemaInputsClients = z.object({
  name: z
    .string()
    .trim()
    .min(5, "Mas de 5 caracteres")
    .max(100, "El nombre debe tener menos caracteres"),
  direction: z.string().trim().min(10, { message: "Minimo 10 caracteres" }),
  cita: z
    .string()
    .refine(
      (val) => !isNaN(new Date(val).getTime()),
      { message: "Fecha y hora inválidas" }
    )
    .refine(
      (val) => new Date(val) > new Date(),
      { message: "La cita debe ser en el futuro" }
    ),
  gender: genderSchema,
  description: z.string().trim().min(10, "Minimo 10 caracteres").optional(), // ← nuevo
});

export type typeInputsClients = z.infer<typeof ShemaInputsClients>;
export type typeInfoPersonas = z.infer<typeof ShemaInputsClients>;
