import { Router } from "express";
import { protectedRoute } from "../../middlewares/protectedRoute.js";
import { habitacionController } from "./habitaciones.controller.js";
const router = Router();
router.get("/", protectedRoute, habitacionController.getAll);
router.get("/:id", protectedRoute, habitacionController.getById);
router.post("/", protectedRoute, habitacionController.create);
router.put("/:id", protectedRoute, habitacionController.update);
router.patch("/:id", protectedRoute, habitacionController.update);
router.delete("/:id", protectedRoute, habitacionController.remove);
export default router;
//# sourceMappingURL=habitaciones.routes.js.map