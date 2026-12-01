import express from "express";
import habitacionesRoutes from "./modules/habitaciones/habitaciones.routes.js";
const app = express();
app.use(express.json());
app.use("/habitaciones", habitacionesRoutes);
export default app;
//# sourceMappingURL=app.js.map