// ==========================================================
// routes/cursosRouter.js - ROUTER DE CURSOS
// ----------------------------------------------------------
// Recibe las peticiones HTTP de /api/cursos y envía la
// respuesta. La lógica la hace el servicio.
// ==========================================================

import { Router } from "express";
import * as cursosService from "../services/cursosService.js";

const router = Router();

// GET /api/cursos -> 200 con el array de cursos en JSON
//                    500 si no se ha podido consultar MariaDB
router.get("/", async (req, res) => {
    try {
        const cursos = await cursosService.listarCursos();
        res.status(200).json(cursos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
