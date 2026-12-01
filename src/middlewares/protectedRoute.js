function protectedRoute(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ") || !authHeader.slice(7).trim()) {
        res.status(401).json({
            error: "Acceso no autorizado: se requiere un token Bearer válido",
        });
        return;
    }
    next();
}
export { protectedRoute };
//# sourceMappingURL=protectedRoute.js.map