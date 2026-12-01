import { habitacionesService } from "./habitaciones.service.js";
import { habitacionIdSchema, createHabitacionSchema, updateHabitacionSchema, } from "./habitaciones.schema.js";
import { HabitacionError, HabitacionValidacionError } from "./habitaciones.error.js";
export const habitacionController = {
    async getAll(_req, res, next) {
        try {
            const habitaciones = await habitacionesService.obtenerTodos();
            res.status(200).json(habitaciones);
        }
        catch (error) {
            next(error);
        }
    },
    async getById(req, res, next) {
        try {
            const parsedId = habitacionIdSchema.safeParse(req.params);
            if (!parsedId.success) {
                throw new HabitacionValidacionError("ID inválido", parsedId.error.flatten());
            }
            const habitacion = await habitacionesService.obtenerPorId(parsedId.data.id);
            res.status(200).json(habitacion);
        }
        catch (error) {
            if (error instanceof HabitacionError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            next(error);
        }
    },
    async create(req, res, next) {
        try {
            const parsed = createHabitacionSchema.safeParse(req.body);
            if (!parsed.success) {
                throw new HabitacionValidacionError("Error de validación al crear habitación", parsed.error.flatten());
            }
            const creada = await habitacionesService.crear(parsed.data);
            res.status(201).json(creada);
        }
        catch (error) {
            if (error instanceof HabitacionError) {
                res.status(error.statusCode).json({
                    error: error.message,
                    ...(error instanceof HabitacionValidacionError && error.details ? { details: error.details } : {}),
                });
                return;
            }
            next(error);
        }
    },
    async update(req, res, next) {
        try {
            const parsedId = habitacionIdSchema.safeParse(req.params);
            if (!parsedId.success) {
                throw new HabitacionValidacionError("ID inválido", parsedId.error.flatten());
            }
            const parsed = updateHabitacionSchema.safeParse(req.body);
            if (!parsed.success) {
                throw new HabitacionValidacionError("Error de validación al actualizar habitación", parsed.error.flatten());
            }
            const actualizada = await habitacionesService.actualizar(parsedId.data.id, parsed.data);
            res.status(200).json(actualizada);
        }
        catch (error) {
            if (error instanceof HabitacionError) {
                res.status(error.statusCode).json({
                    error: error.message,
                    ...(error instanceof HabitacionValidacionError && error.details ? { details: error.details } : {}),
                });
                return;
            }
            next(error);
        }
    },
    async remove(req, res, next) {
        try {
            const parsedId = habitacionIdSchema.safeParse(req.params);
            if (!parsedId.success) {
                throw new HabitacionValidacionError("ID inválido", parsedId.error.flatten());
            }
            await habitacionesService.eliminar(parsedId.data.id);
            res.status(200).json({ message: "Habitación eliminada correctamente" });
        }
        catch (error) {
            if (error instanceof HabitacionError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            next(error);
        }
    },
};
//# sourceMappingURL=habitaciones.controller.js.map