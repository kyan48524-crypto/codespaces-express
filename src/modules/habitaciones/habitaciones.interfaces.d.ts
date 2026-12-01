export interface Habitacion {
    id: number;
    numero: string;
    tipo: string;
    capacidad: number;
    precio_noche: number | string;
    disponible: boolean;
    descripcion: string;
}
export interface CrearHabitacionDTO {
    numero: string;
    tipo: string;
    capacidad: number;
    precio_noche: number;
    disponible?: boolean | undefined;
    descripcion?: string | undefined;
}
export interface ActualizarHabitacionDTO {
    numero?: string | undefined;
    tipo?: string | undefined;
    capacidad?: number | undefined;
    precio_noche?: number | undefined;
    disponible?: boolean | undefined;
    descripcion?: string | undefined;
}
//# sourceMappingURL=habitaciones.interfaces.d.ts.map