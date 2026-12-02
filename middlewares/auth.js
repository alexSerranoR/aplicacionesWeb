export function requiereLogin(req, res, next) {
    if (req.session.usuario) {
        return next();
    }
    res.status(401).json({ error: "Tienes que iniciar sesión." });
}

export function requiereAdmin(req, res, next) {
    if (req.session.usuario && req.session.usuario.rol === "admin") {
        return next();
    }
    res.status(403).json({ error: "Solo un administrador puede hacer esta operación." });
}

const paginasPublicas = ["/login.html", "/registro.html", "/cerrar-sesion.html"];

export function protegerPaginas(req, res, next) {
    if (!req.path.endsWith(".html") || paginasPublicas.includes(req.path)) {
        return next();
    }
    const usuario = req.session.usuario;
    if (!usuario) {
        return res.redirect("/paginas/login.html");
    }
    const esPaginaAdmin = req.path.startsWith("/admin");
    if (esPaginaAdmin && usuario.rol !== "admin") {
        return res.redirect("/paginas/cursos.html");
    }
    next();
}
