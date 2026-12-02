const formLogin = document.querySelector("#form-login");
const inputEmail = document.querySelector("#login-email");
const inputPassword = document.querySelector("#login-password");
const mensaje = document.querySelector("#mensaje");

formLogin.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formLogin);

    const email = inputEmail.value.trim();
    const password = inputPassword.value;
    const errores = [];

    if (!esCorreoValido(email)) {
        errores.push("Escribe un correo válido, por ejemplo nombre@correo.com.");
        marcarCampo(inputEmail, true);
    }
    if (password === "") {
        errores.push("Escribe tu contraseña.");
        marcarCampo(inputPassword, true);
    }
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    try {
        const usuario = await pedirApi("/api/auth/login", "POST", { email, password });
        if (usuario.rol === "admin") {
            location.href = "administracion.html";
        } else {
            location.href = "cursos.html";
        }
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

formLogin.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});
