import { validationResult } from "express-validator";

export function validar(req, res, next) {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        const mensajes = errores.array().map((e) => e.msg);
        return res.status(400).json({ error: mensajes.join(" ") });
    }
    next();
}
