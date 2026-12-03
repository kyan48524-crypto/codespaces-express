import { Pool } from "pg";
export const pool = new Pool({
    host: process.env.PGHOST || "/var/run/postgresql",
    port: Number(process.env.PGPORT) || 5432,
    database: process.env.PGDATABASE || "api_productos",
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || "",
});
//# sourceMappingURL=db.js.map