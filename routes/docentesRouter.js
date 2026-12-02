import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import { requiereAdmin } from "../middlewares/auth.js";
import { subirImagen } from "../middlewares/subida.js";
import * as docentesService from "../services/docentesService.js";

const router = Router();

const reglasDocente = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("email").trim().isEmail().withMessage("El correo no es válido."),
    body("especialidad").trim().notEmpty().withMessage("La especialidad es obligatoria."),
    body("telefono").trim().optional({ values: "falsy" }).matches(/^[0-9 ]{9,15}$/)
        .withMessage("El teléfono debe tener 9 cifras."),
    body("activo").isIn(["0", "1"]).withMessage("El estado no es válido.").toInt()
];

router.get("/", async (req, res) => {
    res.json(await docentesService.listar());
});

router.post("/", requiereAdmin, subirImagen.single("foto"), reglasDocente, validar, async (req, res) => {
    await docentesService.crear(req.body, req.file);
    res.status(201).json({ mensaje: "Docente creado." });
});

router.put("/:id", requiereAdmin, subirImagen.single("foto"), reglasDocente, validar, async (req, res) => {
    await docentesService.actualizar(Number(req.params.id), req.body, req.file);
    res.json({ mensaje: "Docente actualizado." });
});

router.delete("/:id", requiereAdmin, async (req, res) => {
    await docentesService.eliminar(Number(req.params.id));
    res.json({ mensaje: "Docente eliminado." });
});

export default router;
