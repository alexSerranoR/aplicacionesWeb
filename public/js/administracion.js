const mensaje = document.querySelector("#mensaje");

async function cargarResumen() {
    try {
        const datos = await pedirApi("/api/estadisticas");
        document.querySelector("#num-alumnos").textContent = datos.totales.alumnos;
        document.querySelector("#num-cursos").textContent = datos.totales.cursos;
        document.querySelector("#num-matriculas").textContent = datos.totales.matriculas;
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

cargarResumen();
