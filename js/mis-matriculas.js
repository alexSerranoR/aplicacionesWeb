// ==========================================================
// mis-matriculas.js - MATRÍCULAS DEL ALUMNO (paginas/mis-matriculas.html)
// ----------------------------------------------------------
// Muestra las matrículas del alumno en dos tablas (activas e
// historial) y permite cancelar una matrícula activa.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tablaActivas = document.querySelector("#tabla-activas");
const tablaHistorial = document.querySelector("#tabla-historial");
const mensaje = document.querySelector("#mensaje-matriculas");


// ---------- 2. PINTAR LAS TABLAS ----------

// Si una tabla no tiene filas, añadimos una fila con un aviso
function filaVacia(tbody, columnas, texto) {
    const fila = document.createElement("tr");
    const celda = crearCelda(fila, texto);
    celda.colSpan = columnas;
    tbody.appendChild(fila);
}

function pintarMatriculas() {
    tablaActivas.textContent = "";
    tablaHistorial.textContent = "";

    // Solo las matrículas del alumno que tiene la sesión iniciada
    const misMatriculas = matriculas.filter((m) => m.usuarioId === ID_USUARIO_ACTUAL);

    misMatriculas.forEach((matricula) => {
        const fila = document.createElement("tr");

        // El nombre del curso es un enlace a su detalle
        const celdaCurso = crearCelda(fila, "");
        const enlace = document.createElement("a");
        enlace.href = `detalle-curso.html?id=${matricula.cursoId}`;
        enlace.textContent = nombreCurso(matricula.cursoId);
        celdaCurso.appendChild(enlace);

        crearCelda(fila, formatearFecha(matricula.fecha));
        crearCelda(fila, matricula.estado);

        if (matricula.estado === "Activa") {
            // Las activas llevan el botón "Cancelar"
            const celdaAcciones = crearCelda(fila, "");
            celdaAcciones.appendChild(crearBotonAccion("Cancelar", "cancelar", matricula.id, true));
            tablaActivas.appendChild(fila);
        } else {
            tablaHistorial.appendChild(fila);
        }
    });

    if (tablaActivas.children.length === 0) {
        filaVacia(tablaActivas, 4, "No tienes matrículas activas.");
    }
    if (tablaHistorial.children.length === 0) {
        filaVacia(tablaHistorial, 3, "El historial está vacío.");
    }
}


// ---------- 3. EVENTOS ----------

// Delegación: escuchamos los clics en el <tbody> y miramos si es un botón "cancelar"
tablaActivas.addEventListener("click", (event) => {
    const boton = event.target.closest("button[data-accion='cancelar']");
    if (!boton) {
        return;
    }

    const id = Number(boton.dataset.id);
    const matricula = buscarPorId(matriculas, id);

    // confirm() muestra una ventana con Aceptar / Cancelar
    if (!confirm(`¿Seguro que quieres cancelar la matrícula de "${nombreCurso(matricula.cursoId)}"?`)) {
        return;
    }

    cancelarMatricula(id);
    mostrarMensaje(mensaje, "Matrícula cancelada. Ahora aparece en el historial.", "ok");
    pintarMatriculas();
});


// ---------- 4. AL CARGAR LA PÁGINA ----------
pintarMatriculas();
