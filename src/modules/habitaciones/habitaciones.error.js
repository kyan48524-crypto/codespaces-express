export class HabitacionError extends Error {
    statusCode;
    constructor(message, statusCode = 400) {
        super(message);
        this.name = "HabitacionError";
        this.statusCode = statusCode;
    }
}
export class HabitacionNoEncontradaError extends HabitacionError {
    constructor(id) {
        super(id ? `Habitación con id ${id} no encontrada` : "Habitación no encontrada", 404);
        this.name = "HabitacionNoEncontradaError";
    }
}
export class HabitacionValidacionError extends HabitacionError {
    details;
    constructor(message = "Datos de habitación inválidos", details) {
        super(message, 400);
        this.name = "HabitacionValidacionError";
        this.details = details;
    }
}
//# sourceMappingURL=habitaciones.error.js.map