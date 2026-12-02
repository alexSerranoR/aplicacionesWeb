const formRegistro = document.querySelector("#form-registro");
const inputNombre = document.querySelector("#reg-nombre");
const inputApellidos = document.querySelector("#reg-apellidos");
const inputEmail = document.querySelector("#reg-email");
const inputPassword = document.querySelector("#reg-password");
const inputPassword2 = document.querySelector("#reg-password2");
const mensaje = document.querySelector("#mensaje");

function validarRegistro(datos) {
    const errores = [];

    if (datos.nombre === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (datos.apellidos === "") {
        errores.push("Los apellidos son obligatorios.");
        marcarCampo(inputApellidos, true);
    }
    if (!esCorreoValido(datos.email)) {
        errores.push("El correo no tiene un formato válido.");
        marcarCampo(inputEmail, true);
    }
    if (!esPasswordSegura(datos.password)) {
        errores.push("La contraseña debe tener 8 caracteres o más, con mayúscula, minúscula y número.");
        marcarCampo(inputPassword, true);
    }
    if (datos.password !== datos.password2) {
        errores.push("Las contraseñas no coinciden.");
        marcarCampo(inputPassword2, true);
    }
    return errores;
}

formRegistro.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formRegistro);

    const datos = {
        nombre: inputNombre.value.trim(),
        apellidos: inputApellidos.value.trim(),
        email: inputEmail.value.trim(),
        password: inputPassword.value,
        password2: inputPassword2.value
    };

    const errores = validarRegistro(datos);
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    try {
        const respuesta = await pedirApi("/api/auth/registro", "POST", datos);
        formRegistro.reset();
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        setTimeout(() => {
            location.href = "login.html";
        }, 1500);
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

formRegistro.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});
