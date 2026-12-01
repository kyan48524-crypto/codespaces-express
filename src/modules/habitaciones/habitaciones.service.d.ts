import type { Habitacion, CrearHabitacionDTO, ActualizarHabitacionDTO } from "./habitaciones.interfaces.js";
export declare class HabitacionesService {
    obtenerTodos(): Promise<Habitacion[]>;
    obtenerPorId(id: number): Promise<Habitacion>;
    crear(data: CrearHabitacionDTO): Promise<Habitacion>;
    actualizar(id: number, data: ActualizarHabitacionDTO): Promise<Habitacion>;
    eliminar(id: number): Promise<void>;
}
export declare const habitacionesService: HabitacionesService;
//# sourceMappingURL=habitaciones.service.d.ts.map