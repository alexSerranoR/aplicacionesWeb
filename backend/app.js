// ==========================================================
// app.js - SERVIDOR EXPRESS DEL CENTRO DE FORMACIÓN
// ----------------------------------------------------------
// Se arranca desde la carpeta backend/ con:  npm start
//
// Recorrido de una petición:
//   navegador (fetch) -> app.js -> routes/cursosRouter.js
//   -> services/cursosService.js -> dao/cursosDAO.js
//   -> MariaDB -> respuesta JSON
// ==========================================================

import express from "express";
import { fileURLToPath } from "node:url";
import cursosRouter from "./routes/cursosRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;   // PORT viene de .env (lo carga config/db.js)


// ---------- 1. FRONTEND COMO ARCHIVOS ESTÁTICOS ----------
// La carpeta del frontend es la de arriba de backend/ (".."),
// así la página y la API están en el mismo servidor y el
// fetch puede usar la ruta relativa "/api/cursos".
const carpetaFrontend = fileURLToPath(new URL("..", import.meta.url));
app.use(express.static(carpetaFrontend));


// ---------- 2. RUTAS DE LA API ----------
app.use("/api/cursos", cursosRouter);


// ---------- 3. RUTA INEXISTENTE DE LA API: 404 ----------
app.use("/api", (req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});


// ---------- 4. ARRANCAR EL SERVIDOR ----------
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    console.log(`Catálogo: http://localhost:${PORT}/paginas/cursos.html`);
    console.log(`API:      http://localhost:${PORT}/api/cursos`);
});
