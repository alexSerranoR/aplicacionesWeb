const texto = document.querySelector("#texto-sesion");

async function cerrarSesion() {
    try {
        await pedirApi("/api/auth/logout", "POST");
        texto.textContent = "Has cerrado sesión correctamente. ¡Hasta pronto!";
    } catch (error) {
        texto.textContent = error.message;
    }
}

cerrarSesion();
