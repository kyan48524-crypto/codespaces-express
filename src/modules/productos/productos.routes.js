import { Router } from "express";
import { protectedRoute } from "../../middlewares/protectedRoute.js";
const router = Router();
router.use(protectedRoute);
export default router;
//# sourceMappingURL=productos.routes.js.map