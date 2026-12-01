import { z } from "zod";

export const habitacionIdSchema = z.object({
  id: z.coerce.number().int().positive("El id debe ser un número entero positivo"),
});

export const createHabitacionSchema = z.object({
  numero: z.string().trim().min(1, "El número de habitación es obligatorio").max(20),
  tipo: z.string().trim().min(2, "El tipo es obligatorio").max(50),
  capacidad: z.number().int().positive("La capacidad debe ser mayor a 0"),
  precio_noche: z.number().nonnegative("El precio por noche no puede ser negativo"),
  disponible: z.boolean().optional().default(true),
  descripcion: z.string().max(500).optional().default(""),
});

export const updateHabitacionSchema = createHabitacionSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debe enviar al menos un campo para actualizar",
  });

export type CreateHabitacionInput = z.infer<typeof createHabitacionSchema>;
export type UpdateHabitacionInput = z.infer<typeof updateHabitacionSchema>;
