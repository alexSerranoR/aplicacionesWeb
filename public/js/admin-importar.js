const formulario = document.querySelector("#formulario");
const inputArchivo = document.querySelector("#archivo");
const mensaje = document.querySelector("#mensaje");
const resumen = document.querySelector("#resumen");
const listaAvisos = document.querySelector("#lista-avisos");

function pintarResumen(datos) {
    document.querySelector("#num-insertados").textContent = datos.insertados;
    document.querySelector("#num-actualizados").textContent = datos.actualizados;
    document.querySelector("#num-descartados").textContent = datos.descartados;
    document.querySelector("#num-errores").textContent = datos.errores;

    listaAvisos.textContent = "";
    datos.mensajes.forEach((texto) => {
        const item = document.createElement("li");
        item.textContent = texto;
        listaAvisos.appendChild(item);
    });
    resumen.classList.remove("oculto");
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    ocultarMensaje(mensaje);

    if (inputArchivo.files.length === 0) {
        marcarCampo(inputArchivo, true);
        mostrarMensaje(mensaje, "Selecciona un fichero JSON.", "error");
        return;
    }
    if (!confirm("¿Importar los datos de este fichero?")) {
        return;
    }

    try {
        const datos = await pedirApi("/api/importar", "POST", new FormData(formulario));
        pintarResumen(datos);
        mostrarMensaje(mensaje, "Importación terminada.", "ok");
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

inputArchivo.addEventListener("change", () => {
    marcarCampo(inputArchivo, false);
});
