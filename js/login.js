// ==========================================================
// login.js - INICIO DE SESIÓN (paginas/login.html)
// ----------------------------------------------------------
// Al enviar el formulario:
//  1. Evitamos que se envíe (preventDefault).
//  2. Comprobamos que los campos son correctos.
//  3. Buscamos el usuario en el array "usuarios".
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const formLogin = document.querySelector("#form-login");
const inputCorreo = document.querySelector("#login-correo");
const inputContrasena = document.querySelector("#login-contrasena");
const mensaje = document.querySelector("#mensaje-login");


// ---------- 2. EVENTO SUBMIT DEL FORMULARIO ----------
formLogin.addEventListener("submit", (event) => {
    // Sin esto, el navegador enviaría el formulario y cambiaría de página
    event.preventDefault();

    limpiarMarcas(formLogin);
    const correo = inputCorreo.value.trim();
    const contrasena = inputContrasena.value;

    // Guardamos todos los errores en un array para mostrarlos juntos
    const errores = [];

    if (correo === "") {
        errores.push("Escribe tu correo electrónico.");
        marcarCampo(inputCorreo, true);
    } else if (!esCorreoValido(correo)) {
        errores.push("El correo no tiene un formato válido (ejemplo: nombre@correo.com).");
        marcarCampo(inputCorreo, true);
    }

    if (contrasena === "") {
        errores.push("Escribe tu contraseña.");
        marcarCampo(inputContrasena, true);
    }

    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    // Los datos tienen buen formato: buscamos el usuario en el array
    const usuario = usuarios.find((u) => u.correo === correo && u.contrasena === contrasena);

    if (!usuario) {
        mostrarMensaje(mensaje, "Correo o contraseña incorrectos.", "error");
        return;
    }

    if (usuario.estado !== "Activo") {
        mostrarMensaje(mensaje, "Tu cuenta está desactivada. Contacta con el centro.", "error");
        return;
    }

    // Login correcto: saludamos y llevamos al usuario a su zona
    mostrarMensaje(mensaje, `¡Hola, ${usuario.nombre}! Entrando...`, "ok");

    let destino = "cursos.html";
    if (usuario.rol === "Administrador") {
        destino = "administracion.html";
    }

    // Esperamos 1,5 segundos para que se lea el mensaje y cambiamos de página
    setTimeout(() => {
        location.href = destino;
    }, 1500);
});


// ---------- 3. AL ESCRIBIR, QUITAMOS LA MARCA ROJA DEL CAMPO ----------
// Delegación: un solo evento "input" en el formulario sirve para todos sus campos
formLogin.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});
