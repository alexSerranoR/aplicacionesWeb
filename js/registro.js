// ==========================================================
// registro.js - REGISTRO DE ALUMNOS (paginas/registro.html)
// ----------------------------------------------------------
// Valida el formulario y, si todo es correcto, añade el nuevo
// alumno al array "usuarios".
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const formRegistro = document.querySelector("#form-registro");
const inputNombre = document.querySelector("#reg-nombre");
const inputApellidos = document.querySelector("#reg-apellidos");
const inputCorreo = document.querySelector("#reg-correo");
const inputContrasena = document.querySelector("#reg-contrasena");
const inputConfirmar = document.querySelector("#reg-confirmar");
const mensaje = document.querySelector("#mensaje-registro");

const LONGITUD_MINIMA = 8;


// ---------- 2. VALIDACIÓN ----------
// Devuelve un array con los errores encontrados (vacío si no hay ninguno)
function validarRegistro() {
    const errores = [];
    const correo = inputCorreo.value.trim();

    if (inputNombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }

    if (inputApellidos.value.trim() === "") {
        errores.push("Los apellidos son obligatorios.");
        marcarCampo(inputApellidos, true);
    }

    if (!esCorreoValido(correo)) {
        errores.push("Escribe un correo válido (ejemplo: nombre@correo.com).");
        marcarCampo(inputCorreo, true);
    } else if (usuarios.find((u) => u.correo === correo)) {
        // Buscamos en el array: el correo no puede estar repetido
        errores.push("Ya existe una cuenta con ese correo.");
        marcarCampo(inputCorreo, true);
    }

    if (inputContrasena.value.length < LONGITUD_MINIMA) {
        errores.push(`La contraseña debe tener al menos ${LONGITUD_MINIMA} caracteres.`);
        marcarCampo(inputContrasena, true);
    }

    if (inputConfirmar.value !== inputContrasena.value) {
        errores.push("Las dos contraseñas no coinciden.");
        marcarCampo(inputConfirmar, true);
    }

    return errores;
}


// ---------- 3. EVENTOS ----------
formRegistro.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarMarcas(formRegistro);

    const errores = validarRegistro();
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    // Creamos un objeto con los datos del formulario y lo añadimos al array
    const nuevoUsuario = {
        id: siguienteId(usuarios),
        nombre: inputNombre.value.trim(),
        apellidos: inputApellidos.value.trim(),
        correo: inputCorreo.value.trim(),
        contrasena: inputContrasena.value,
        telefono: "",
        rol: "Alumno",
        alta: fechaHoy(),
        estado: "Activo"
    };
    usuarios.push(nuevoUsuario);
    console.log("Usuarios registrados:", usuarios);

    mostrarMensaje(mensaje, `Cuenta creada para ${nuevoUsuario.nombre}. Ya puedes iniciar sesión.`, "ok");

    // reset() vacía todos los campos del formulario
    formRegistro.reset();
});

// Al escribir en un campo le quitamos la marca roja
formRegistro.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});
