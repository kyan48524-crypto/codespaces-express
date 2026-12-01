import { Router } from "express";
import type { Request, Response } from "express";
import { protectedRoute } from "../../middlewares/protectedRoute.js";

export default function calculadoraRoutes() {
  const router = Router();

  router.get("/", protectedRoute, (_req: Request, res: Response) => {
    res.json({ message: "Ruta de calculadora funcionando" });
  });

  return router;
}
