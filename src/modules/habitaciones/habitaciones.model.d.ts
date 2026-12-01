import type { Habitacion, CrearHabitacionDTO, ActualizarHabitacionDTO } from "./habitaciones.interfaces.js";
export declare const habitacionesModel: {
    findAll(): Promise<Habitacion[]>;
    findById(id: number): Promise<Habitacion | null>;
    create(data: CrearHabitacionDTO): Promise<Habitacion>;
    update(id: number, data: ActualizarHabitacionDTO): Promise<Habitacion | null>;
    remove(id: number): Promise<boolean>;
};
//# sourceMappingURL=habitaciones.model.d.ts.map