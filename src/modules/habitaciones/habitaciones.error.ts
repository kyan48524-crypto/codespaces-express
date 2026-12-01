export class HabitacionError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "HabitacionError";
    this.statusCode = statusCode;
  }
}

export class HabitacionNoEncontradaError extends HabitacionError {
  constructor(id?: number) {
    super(id ? `Habitación con id ${id} no encontrada` : "Habitación no encontrada", 404);
    this.name = "HabitacionNoEncontradaError";
  }
}

export class HabitacionValidacionError extends HabitacionError {
  details?: unknown;

  constructor(message = "Datos de habitación inválidos", details?: unknown) {
    super(message, 400);
    this.name = "HabitacionValidacionError";
    this.details = details;
  }
}
