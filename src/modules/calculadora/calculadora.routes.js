import { Router } from "express";
import { protectedRoute } from "../../middlewares/protectedRoute.js";
export default function calculadoraRoutes() {
    const router = Router();
    router.get("/", protectedRoute, (_req, res) => {
        res.json({ message: "Ruta de calculadora funcionando" });
    });
    return router;
}
//# sourceMappingURL=calculadora.routes.js.map