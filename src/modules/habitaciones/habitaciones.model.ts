import { pool } from "../../config/db.js";
import type {
  Habitacion,
  CrearHabitacionDTO,
  ActualizarHabitacionDTO,
} from "./habitaciones.interfaces.js";

export const habitacionesModel = {
  async findAll(): Promise<Habitacion[]> {
    const result = await pool.query<Habitacion>(
      "SELECT id, numero, tipo, capacidad, precio_noche, disponible, descripcion FROM public.habitaciones ORDER BY id ASC"
    );
    return result.rows;
  },

  async findById(id: number): Promise<Habitacion | null> {
    const result = await pool.query<Habitacion>(
      "SELECT id, numero, tipo, capacidad, precio_noche, disponible, descripcion FROM public.habitaciones WHERE id = $1",
      [id]
    );
    return result.rows[0] ?? null;
  },

  async create(data: CrearHabitacionDTO): Promise<Habitacion> {
    const result = await pool.query<Habitacion>(
      `INSERT INTO public.habitaciones (numero, tipo, capacidad, precio_noche, disponible, descripcion)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, numero, tipo, capacidad, precio_noche, disponible, descripcion`,
      [
        data.numero,
        data.tipo,
        data.capacidad,
        data.precio_noche,
        data.disponible ?? true,
        data.descripcion ?? "",
      ]
    );
    return result.rows[0] as Habitacion;
  },

  async update(id: number, data: ActualizarHabitacionDTO): Promise<Habitacion | null> {
    const entries = Object.entries(data).filter(([, value]) => value !== undefined);
    if (entries.length === 0) {
      return this.findById(id);
    }

    const setClause = entries.map(([key], index) => `${key} = $${index + 1}`).join(", ");
    const values = [...entries.map(([, value]) => value), id];

    const result = await pool.query<Habitacion>(
      `UPDATE public.habitaciones
       SET ${setClause}
       WHERE id = $${values.length}
       RETURNING id, numero, tipo, capacidad, precio_noche, disponible, descripcion`,
      values
    );
    return result.rows[0] ?? null;
  },

   async remove(id: number): Promise<boolean> {
    const result = await pool.query(
      "DELETE FROM public.habitaciones WHERE id = $1",
      [id]
    );
    return Boolean(result.rowCount && result.rowCount > 0);
  },
};
