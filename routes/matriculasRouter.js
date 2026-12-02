import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import { requiereAdmin } from "../middlewares/auth.js";
import * as matriculasService from "../services/matriculasService.js";

const router = Router();

router.get("/", requiereAdmin, async (req, res) => {
    res.json(await matriculasService.listarTodas());
});

router.get("/mias", async (req, res) => {
    res.json(await matriculasService.listarPorUsuario(req.session.usuario.id_usuario));
});

router.post("/", body("id_curso").isInt().withMessage("Elige un curso.").toInt(), validar, async (req, res) => {
    const usuario = req.session.usuario;
    let idUsuario = usuario.id_usuario;
    if (usuario.rol === "admin" && req.body.id_usuario) {
        idUsuario = Number(req.body.id_usuario);
    }
    await matriculasService.matricular(idUsuario, req.body.id_curso);
    res.status(201).json({ mensaje: "Matrícula realizada." });
});

router.put("/:id/cancelar", async (req, res) => {
    await matriculasService.cancelar(Number(req.params.id), req.session.usuario);
    res.json({ mensaje: "Matrícula cancelada." });
});

export default router;
