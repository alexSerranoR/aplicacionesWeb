import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import * as usuariosService from "../services/usuariosService.js";

const router = Router();

const reglasPerfil = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("password").optional({ values: "falsy" }).isStrongPassword({ minSymbols: 0 })
        .withMessage("La contraseña debe tener 8 caracteres o más, con mayúscula, minúscula y número."),
    body("password2").custom((valor, { req }) => !req.body.password || valor === req.body.password)
        .withMessage("Las contraseñas no coinciden.")
];

router.get("/", async (req, res) => {
    res.json(await usuariosService.obtener(req.session.usuario.id_usuario));
});

router.put("/", reglasPerfil, validar, async (req, res) => {
    const usuario = await usuariosService.actualizarPerfil(req.session.usuario.id_usuario, req.body);
    req.session.usuario.nombre = usuario.nombre;
    res.json(usuario);
});

export default router;
