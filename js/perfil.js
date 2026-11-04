// ==========================================================
// perfil.js - MI PERFIL (paginas/perfil.html)
// ----------------------------------------------------------
// 1. Rellena el formulario con los datos del usuario actual.
// 2. Al guardar, valida y actualiza el objeto del usuario.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const formPerfil = document.querySelector("#form-perfil");
const inputCorreo = document.querySelector("#perfil-correo");
const inputNombre = document.querySelector("#perfil-nombre");
const inputApellidos = document.querySelector("#perfil-apellidos");
const inputTelefono = document.querySelector("#perfil-telefono");
const inputContrasena = document.querySelector("#perfil-contrasena");
const mensaje = document.querySelector("#mensaje-perfil");

// Buscamos en el array el usuario que tiene la sesión iniciada
const usuario = buscarPorId(usuarios, ID_USUARIO_ACTUAL);


// ---------- 2. RELLENAR EL FORMULARIO CON LOS DATOS ----------
function rellenarPerfil() {
    inputCorreo.value = usuario.correo;
    inputNombre.value = usuario.nombre;
    inputApellidos.value = usuario.apellidos;
    inputTelefono.value = usuario.telefono;
    inputContrasena.value = "";
}


// ---------- 3. EVENTO SUBMIT ----------
formPerfil.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarMarcas(formPerfil);

    const errores = [];
    const telefono = inputTelefono.value.trim();
    const contrasena = inputContrasena.value;

    if (inputNombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (inputApellidos.value.trim() === "") {
        errores.push("Los apellidos son obligatorios.");
        marcarCampo(inputApellidos, true);
    }
    if (!esTelefonoValido(telefono)) {
        errores.push("El teléfono debe tener 9 números.");
        marcarCampo(inputTelefono, true);
    }
    // La contraseña es opcional: solo se comprueba si se ha escrito algo
    if (contrasena !== "" && contrasena.length < 8) {
        errores.push("La nueva contraseña debe tener al menos 8 caracteres.");
        marcarCampo(inputContrasena, true);
    }

    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    // Modificamos las propiedades del objeto del usuario
    usuario.nombre = inputNombre.value.trim();
    usuario.apellidos = inputApellidos.value.trim();
    usuario.telefono = telefono;
    if (contrasena !== "") {
        usuario.contrasena = contrasena;
    }
    console.log("Usuario actualizado:", usuario);

    mostrarMensaje(mensaje, "Cambios guardados correctamente.", "ok");
    rellenarPerfil();
});

formPerfil.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});


// ---------- 4. AL CARGAR LA PÁGINA ----------
rellenarPerfil();
