const tablaActivas = document.querySelector("#tabla-activas");
const tablaHistorial = document.querySelector("#tabla-historial");
const mensaje = document.querySelector("#mensaje");

function pintarMatriculas(matriculas) {
    tablaActivas.textContent = "";
    tablaHistorial.textContent = "";

    const activas = matriculas.filter((m) => m.estado === "activa");
    const canceladas = matriculas.filter((m) => m.estado === "cancelada");

    activas.forEach((matricula) => {
        const fila = document.createElement("tr");
        crearCelda(fila, matricula.curso);
        crearCelda(fila, `${formatearFecha(matricula.fecha_inicio)} - ${formatearFecha(matricula.fecha_fin)}`);
        crearCelda(fila, matricula.horario || "-");
        crearCelda(fila, formatearFecha(matricula.fecha_matricula));
        const acciones = crearCelda(fila, "");
        acciones.appendChild(crearBotonAccion("Cancelar", "cancelar", matricula.id_matricula, true));
        tablaActivas.appendChild(fila);
    });

    canceladas.forEach((matricula) => {
        const fila = document.createElement("tr");
        crearCelda(fila, matricula.curso);
        crearCelda(fila, `${formatearFecha(matricula.fecha_inicio)} - ${formatearFecha(matricula.fecha_fin)}`);
        crearCelda(fila, formatearFecha(matricula.fecha_matricula));
        crearCelda(fila, "Cancelada");
        tablaHistorial.appendChild(fila);
    });

    if (activas.length === 0) {
        filaVacia(tablaActivas, 5, "No tienes matrículas activas.");
    }
    if (canceladas.length === 0) {
        filaVacia(tablaHistorial, 4, "No hay matrículas canceladas.");
    }
}

async function cargarMatriculas() {
    try {
        const matriculas = await pedirApi("/api/matriculas/mias");
        pintarMatriculas(matriculas);
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

tablaActivas.addEventListener("click", async (event) => {
    const boton = event.target.closest("button");
    if (!boton || !confirm("¿Seguro que quieres cancelar esta matrícula?")) {
        return;
    }
    try {
        await pedirApi(`/api/matriculas/${boton.dataset.id}/cancelar`, "PUT");
        mostrarMensaje(mensaje, "Matrícula cancelada. La tienes en el historial.", "ok");
        cargarMatriculas();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

cargarMatriculas();
