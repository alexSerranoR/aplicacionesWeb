import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import { requiereAdmin } from "../middlewares/auth.js";
import { subirImagen } from "../middlewares/subida.js";
import * as cursosService from "../services/cursosService.js";

const router = Router();

const reglasCurso = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("descripcion").trim(),
    body("id_docente").isInt().withMessage("Elige un docente.").toInt(),
    body("id_aula").isInt().withMessage("Elige un aula.").toInt(),
    body("fecha_inicio").isDate().withMessage("La fecha de inicio no es válida."),
    body("fecha_fin").isDate().withMessage("La fecha de fin no es válida.")
        .custom((valor, { req }) => valor >= req.body.fecha_inicio)
        .withMessage("La fecha de fin no puede ser anterior a la de inicio."),
    body("horario").trim(),
    body("plazas").isInt({ min: 1 }).withMessage("Las plazas deben ser un número mayor que 0.").toInt(),
    body("estado").isIn(["activo", "inactivo"]).withMessage("El estado no es válido.")
];

router.get("/", async (req, res) => {
    res.json(await cursosService.listar());
});

router.get("/:id", async (req, res) => {
    res.json(await cursosService.obtener(Number(req.params.id)));
});

router.post("/", requiereAdmin, subirImagen.single("imagen"), reglasCurso, validar, async (req, res) => {
    await cursosService.crear(req.body, req.file);
    res.status(201).json({ mensaje: "Curso creado." });
});

router.put("/:id", requiereAdmin, subirImagen.single("imagen"), reglasCurso, validar, async (req, res) => {
    await cursosService.actualizar(Number(req.params.id), req.body, req.file);
    res.json({ mensaje: "Curso actualizado." });
});

router.delete("/:id", requiereAdmin, async (req, res) => {
    await cursosService.eliminar(Number(req.params.id));
    res.json({ mensaje: "Curso eliminado." });
});

export default router;
