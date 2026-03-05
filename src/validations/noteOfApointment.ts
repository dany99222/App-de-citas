
import z from "zod";

export const notaSchema = z.object({
  contenido: z.string().min(1, "La nota no puede estar vacía").max(500, "Máximo 500 caracteres"),
  appointmentId: z.number(),
});

export type NotaForm = z.infer<typeof notaSchema>;