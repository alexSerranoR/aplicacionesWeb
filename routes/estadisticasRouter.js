import { Router } from "express";
import * as estadisticasService from "../services/estadisticasService.js";

const router = Router();

router.get("/", async (req, res) => {
    res.json(await estadisticasService.obtener());
});

export default router;
