const tabla = document.querySelector("#tabla-aulas");
const casillaActivas = document.querySelector("#solo-activas");
const mensaje = document.querySelector("#mensaje");

let aulas = [];

function pintarAulas() {
    tabla.textContent = "";
    let lista = aulas;
    if (casillaActivas.checked) {
        lista = aulas.filter((aula) => aula.estado === "activa");
    }

    lista.forEach((aula) => {
        const fila = document.createElement("tr");
        crearCelda(fila, aula.nombre);
        crearCelda(fila, aula.edificio);
        crearCelda(fila, aula.planta || "-");
        crearCelda(fila, aula.capacidad);
        crearCelda(fila, aula.equipamiento || "-");
        crearCelda(fila, aula.estado === "activa" ? "Activa" : "Inactiva");
        tabla.appendChild(fila);
    });
}

async function cargarAulas() {
    try {
        aulas = await pedirApi("/api/aulas");
        pintarAulas();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

casillaActivas.addEventListener("change", pintarAulas);

cargarAulas();
