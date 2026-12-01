import { habitacionesModel } from "./habitaciones.model.js";
import { HabitacionNoEncontradaError } from "./habitaciones.error.js";
import type {
  Habitacion,
  CrearHabitacionDTO,
  ActualizarHabitacionDTO,
} from "./habitaciones.interfaces.js";

export class HabitacionesService {
  async obtenerTodos(): Promise<Habitacion[]> {
    return habitacionesModel.findAll();
  }

  async obtenerPorId(id: number): Promise<Habitacion> {
    const habitacion = await habitacionesModel.findById(id);
    if (!habitacion) {
      throw new HabitacionNoEncontradaError(id);
    }
    return habitacion;
  }

  async crear(data: CrearHabitacionDTO): Promise<Habitacion> {
    return habitacionesModel.create(data);
  }

  async actualizar(id: number, data: ActualizarHabitacionDTO): Promise<Habitacion> {
    const actualizada = await habitacionesModel.update(id, data);
    if (!actualizada) {
      throw new HabitacionNoEncontradaError(id);
    }
    return actualizada;
  }

  async eliminar(id: number): Promise<void> {
    const eliminada = await habitacionesModel.remove(id);
    if (!eliminada) {
      throw new HabitacionNoEncontradaError(id);
    }
  }
}

export const habitacionesService = new HabitacionesService();
