import { habitacionesModel } from "./habitaciones.model.js";
import { HabitacionNoEncontradaError } from "./habitaciones.error.js";
export class HabitacionesService {
    async obtenerTodos() {
        return habitacionesModel.findAll();
    }
    async obtenerPorId(id) {
        const habitacion = await habitacionesModel.findById(id);
        if (!habitacion) {
            throw new HabitacionNoEncontradaError(id);
        }
        return habitacion;
    }
    async crear(data) {
        return habitacionesModel.create(data);
    }
    async actualizar(id, data) {
        const actualizada = await habitacionesModel.update(id, data);
        if (!actualizada) {
            throw new HabitacionNoEncontradaError(id);
        }
        return actualizada;
    }
    async eliminar(id) {
        const eliminada = await habitacionesModel.remove(id);
        if (!eliminada) {
            throw new HabitacionNoEncontradaError(id);
        }
    }
}
export const habitacionesService = new HabitacionesService();
//# sourceMappingURL=habitaciones.service.js.map