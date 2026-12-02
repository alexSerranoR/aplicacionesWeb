import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../middlewares/validar.js";
import * as authService from "../services/authService.js";

const router = Router();

const reglasRegistro = [
    body("nombre").trim().notEmpty().withMessage("El nombre es obligatorio."),
    body("apellidos").trim().notEmpty().withMessage("Los apellidos son obligatorios."),
    body("email").trim().isEmail().withMessage("El correo no es válido."),
    body("password").isStrongPassword({ minSymbols: 0 })
        .withMessage("La contraseña debe tener 8 caracteres o más, con mayúscula, minúscula y número."),
    body("password2").custom((valor, { req }) => valor === req.body.password)
        .withMessage("Las contraseñas no coinciden.")
];

const reglasLogin = [
    body("email").trim().isEmail().withMessage("El correo no es válido."),
    body("password").notEmpty().withMessage("Escribe la contraseña.")
];

router.post("/registro", reglasRegistro, validar, async (req, res) => {
    await authService.registrar(req.body);
    res.status(201).json({ mensaje: "Cuenta creada. Ya puedes iniciar sesión." });
});

router.post("/login", reglasLogin, validar, async (req, res) => {
    const usuario = await authService.login(req.body.email, req.body.password);
    req.session.usuario = usuario;
    res.json(usuario);
});

router.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.json({ mensaje: "Sesión cerrada." });
    });
});

router.get("/sesion", (req, res) => {
    res.json(req.session.usuario || null);
});

export default router;
