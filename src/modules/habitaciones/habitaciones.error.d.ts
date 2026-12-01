export declare class HabitacionError extends Error {
    statusCode: number;
    constructor(message: string, statusCode?: number);
}
export declare class HabitacionNoEncontradaError extends HabitacionError {
    constructor(id?: number);
}
export declare class HabitacionValidacionError extends HabitacionError {
    details?: unknown;
    constructor(message?: string, details?: unknown);
}
//# sourceMappingURL=habitaciones.error.d.ts.map