import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import * as usuariosService from "../services/usuariosService.js";

const router = Router();

const reglasUsuario = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("rol").isIn(["alumno", "admin"]).withMessage("El rol no es válido."),
    body("activo").isBoolean().withMessage("El estado no es válido.").toBoolean()
];

router.get("/", async (req, res) => {
    res.json(await usuariosService.listar());
});

router.put("/:id", reglasUsuario, validar, async (req, res) => {
    const id = Number(req.params.id);
    await usuariosService.actualizar(id, req.body, req.session.usuario.id_usuario);
    res.json({ mensaje: "Usuario actualizado." });
});

export default router;
