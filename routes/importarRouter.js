import { Router } from "express";
import { subirJson } from "../middlewares/subida.js";
import * as importarService from "../services/importarService.js";

const router = Router();

router.post("/", subirJson.single("archivo"), async (req, res) => {
    const resumen = await importarService.importar(req.body.tipo, req.file);
    res.json(resumen);
});

export default router;
