import express from "express";
import session from "express-session";
import morgan from "morgan";
import helmet from "helmet";
import { fileURLToPath } from "node:url";
import { requiereLogin, requiereAdmin, protegerPaginas } from "./middlewares/auth.js";
import authRouter from "./routes/authRouter.js";
import perfilRouter from "./routes/perfilRouter.js";
import usuariosRouter from "./routes/usuariosRouter.js";
import cursosRouter from "./routes/cursosRouter.js";
import docentesRouter from "./routes/docentesRouter.js";
import aulasRouter from "./routes/aulasRouter.js";
import matriculasRouter from "./routes/matriculasRouter.js";
import estadisticasRouter from "./routes/estadisticasRouter.js";
import importarRouter from "./routes/importarRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;
const carpetaPublica = fileURLToPath(new URL("./public", import.meta.url));

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// páginas
app.use("/paginas", protegerPaginas);
app.use(express.static(carpetaPublica));

// api
app.use("/api/auth", authRouter);
app.use("/api/perfil", requiereLogin, perfilRouter);
app.use("/api/usuarios", requiereAdmin, usuariosRouter);
app.use("/api/cursos", requiereLogin, cursosRouter);
app.use("/api/docentes", requiereLogin, docentesRouter);
app.use("/api/aulas", requiereLogin, aulasRouter);
app.use("/api/matriculas", requiereLogin, matriculasRouter);
app.use("/api/estadisticas", requiereAdmin, estadisticasRouter);
app.use("/api/importar", requiereAdmin, importarRouter);

// errores
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});

app.use((err, req, res, next) => {
    if (err.status) {
        return res.status(err.status).json({ error: err.message });
    }
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "El archivo es demasiado grande." });
    }
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "Ya existe un registro con ese correo." });
    }
    console.error(err);
    res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
