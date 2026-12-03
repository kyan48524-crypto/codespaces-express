import { pool } from "../../config/db.js";
export const habitacionesModel = {
    async findAll() {
        const result = await pool.query("SELECT id, numero, tipo, capacidad, precio_noche, disponible, descripcion FROM public.habitaciones ORDER BY id ASC");
        return result.rows;
    },
    async findById(id) {
        const result = await pool.query("SELECT id, numero, tipo, capacidad, precio_noche, disponible, descripcion FROM public.habitaciones WHERE id = $1", [id]);
        return result.rows[0] ?? null;
    },
    async create(data) {
        const result = await pool.query(`INSERT INTO public.habitaciones (numero, tipo, capacidad, precio_noche, disponible, descripcion)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, numero, tipo, capacidad, precio_noche, disponible, descripcion`, [
            data.numero,
            data.tipo,
            data.capacidad,
            data.precio_noche,
            data.disponible ?? true,
            data.descripcion ?? "",
        ]);
        return result.rows[0];
    },
    async update(id, data) {
        const entries = Object.entries(data).filter(([, value]) => value !== undefined);
        if (entries.length === 0) {
            return this.findById(id);
        }
        const setClause = entries.map(([key], index) => `${key} = $${index + 1}`).join(", ");
        const values = [...entries.map(([, value]) => value), id];
        const result = await pool.query(`UPDATE public.habitaciones
       SET ${setClause}
       WHERE id = $${values.length}
       RETURNING id, numero, tipo, capacidad, precio_noche, disponible, descripcion`, values);
        return result.rows[0] ?? null;
    },
    async remove(id) {
        const result = await pool.query("DELETE FROM public.habitaciones WHERE id = $1", [id]);
        return Boolean(result.rowCount && result.rowCount > 0);
    },
};
//# sourceMappingURL=habitaciones.model.js.map