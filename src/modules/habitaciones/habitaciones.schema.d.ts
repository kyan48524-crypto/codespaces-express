import { z } from "zod";
export declare const habitacionIdSchema: z.ZodObject<{
    id: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const createHabitacionSchema: z.ZodObject<{
    numero: z.ZodString;
    tipo: z.ZodString;
    capacidad: z.ZodNumber;
    precio_noche: z.ZodNumber;
    disponible: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    descripcion: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export declare const updateHabitacionSchema: z.ZodObject<{
    numero: z.ZodOptional<z.ZodString>;
    tipo: z.ZodOptional<z.ZodString>;
    capacidad: z.ZodOptional<z.ZodNumber>;
    precio_noche: z.ZodOptional<z.ZodNumber>;
    disponible: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    descripcion: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
}, z.core.$strip>;
export type CreateHabitacionInput = z.infer<typeof createHabitacionSchema>;
export type UpdateHabitacionInput = z.infer<typeof updateHabitacionSchema>;
//# sourceMappingURL=habitaciones.schema.d.ts.map