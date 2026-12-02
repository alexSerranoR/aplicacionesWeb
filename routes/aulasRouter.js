import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import { requiereAdmin } from "../middlewares/auth.js";
import * as aulasService from "../services/aulasService.js";

const router = Router();

const reglasAula = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("edificio").trim().notEmpty().withMessage("El edificio es obligatorio."),
    body("planta").trim(),
    body("capacidad").isInt({ min: 1 }).withMessage("La capacidad debe ser un número mayor que 0.").toInt(),
    body("equipamiento").trim(),
    body("estado").isIn(["activa", "inactiva"]).withMessage("El estado no es válido.")
];

router.get("/", async (req, res) => {
    res.json(await aulasService.listar());
});

router.post("/", requiereAdmin, reglasAula, validar, async (req, res) => {
    await aulasService.crear(req.body);
    res.status(201).json({ mensaje: "Aula creada." });
});

router.put("/:id", requiereAdmin, reglasAula, validar, async (req, res) => {
    await aulasService.actualizar(Number(req.params.id), req.body);
    res.json({ mensaje: "Aula actualizada." });
});

router.delete("/:id", requiereAdmin, async (req, res) => {
    await aulasService.eliminar(Number(req.params.id));
    res.json({ mensaje: "Aula eliminada." });
});

export default router;
