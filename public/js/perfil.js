const formPerfil = document.querySelector("#form-perfil");
const inputEmail = document.querySelector("#perfil-email");
const inputNombre = document.querySelector("#perfil-nombre");
const inputPassword = document.querySelector("#perfil-password");
const inputPassword2 = document.querySelector("#perfil-password2");
const datosPerfil = document.querySelector("#perfil-datos");
const mensaje = document.querySelector("#mensaje");

function pintarPerfil(usuario) {
    inputEmail.value = usuario.email;
    inputNombre.value = usuario.nombre;
    const rol = usuario.rol === "admin" ? "Administrador" : "Alumno";
    datosPerfil.textContent = `${rol}. Cuenta creada el ${formatearFecha(usuario.fecha_registro)}.`;
}

async function cargarPerfil() {
    try {
        pintarPerfil(await pedirApi("/api/perfil"));
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

formPerfil.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formPerfil);

    const datos = {
        nombre: inputNombre.value.trim(),
        password: inputPassword.value,
        password2: inputPassword2.value
    };
    const errores = [];

    if (datos.nombre === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (datos.password !== "" && !esPasswordSegura(datos.password)) {
        errores.push("La contraseña debe tener 8 caracteres o más, con mayúscula, minúscula y número.");
        marcarCampo(inputPassword, true);
    }
    if (datos.password !== datos.password2) {
        errores.push("Las contraseñas no coinciden.");
        marcarCampo(inputPassword2, true);
    }
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }
    if (!confirm("¿Guardar los cambios del perfil?")) {
        return;
    }

    try {
        pintarPerfil(await pedirApi("/api/perfil", "PUT", datos));
        inputPassword.value = "";
        inputPassword2.value = "";
        mostrarMensaje(mensaje, "Perfil actualizado.", "ok");
        cargarSesion();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

formPerfil.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});

cargarPerfil();
