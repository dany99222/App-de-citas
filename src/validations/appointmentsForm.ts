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
      (val) => {
        // Validar que sea una fecha válida
        const date = new Date(val);
        return !isNaN(date.getTime()); // true si es válida
      },
      {
        message: "Fecha y hora inválidas",
      },
    )
    .refine(
      (val) => {
        const date = new Date(val);
        return date > new Date(); // no permitir fechas pasadas
      },
      {
        message: "La cita debe ser en el futuro",
      },
    ),
  gender: genderSchema,
});

export type typeInputsClients = z.infer<typeof ShemaInputsClients>;
