// ==========================================================
// admin-matriculas.js - GESTIÓN DE MATRÍCULAS (paginas/admin-matriculas.html)
// ----------------------------------------------------------
// - Tabla con todas las matrículas (filtrable por estado).
// - Formulario para matricular a un alumno en un curso.
// - Botón para cancelar una matrícula activa.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tabla = document.querySelector("#tabla-admin");
const contador = document.querySelector("#contador-admin");
const mensaje = document.querySelector("#mensaje-admin");
const formFiltros = document.querySelector("#form-filtros");
const selectFiltro = document.querySelector("#filtro-estado");
const formulario = document.querySelector("#form-admin");
const selectAlumno = document.querySelector("#mat-alumno");
const selectCurso = document.querySelector("#mat-curso");


// ---------- 2. RELLENAR LOS SELECT DEL FORMULARIO ----------
function rellenarSelects() {
    // Solo alumnos activos
    const alumnos = usuarios.filter((u) => u.rol === "Alumno" && u.estado === "Activo");
    rellenarSelect(selectAlumno, alumnos, (u) => `${u.nombre} ${u.apellidos}`);

    // Solo cursos activos; mostramos también las plazas libres
    const cursosActivos = cursos.filter((c) => c.estado === "Activo");
    rellenarSelect(selectCurso, cursosActivos, (c) => `${c.nombre} (${c.plazas} plazas libres)`);
}


// ---------- 3. PINTAR LA TABLA ----------
function pintarTabla() {
    const filtro = selectFiltro.value;
    tabla.textContent = "";

    const filtradas = matriculas.filter((m) => filtro === "todas" || m.estado === filtro);

    filtradas.forEach((matricula) => {
        const fila = document.createElement("tr");
        crearCelda(fila, nombreUsuario(matricula.usuarioId));
        crearCelda(fila, nombreCurso(matricula.cursoId));
        crearCelda(fila, formatearFecha(matricula.fecha));
        crearCelda(fila, matricula.estado);

        const acciones = crearCelda(fila, "");
        if (matricula.estado === "Activa") {
            acciones.appendChild(crearBotonAccion("Cancelar", "cancelar", matricula.id, true));
        } else {
            acciones.textContent = "—";
        }

        tabla.appendChild(fila);
    });

    contador.textContent = `Mostrando ${filtradas.length} de ${matriculas.length} matrículas.`;
}


// ---------- 4. EVENTOS ----------

// Cambiar el filtro vuelve a pintar la tabla
selectFiltro.addEventListener("change", pintarTabla);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

// Nueva matrícula
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    if (selectAlumno.value === "" || selectCurso.value === "") {
        mostrarMensaje(mensaje, "Elige un alumno y un curso.", "error");
        return;
    }

    const usuarioId = Number(selectAlumno.value);
    const cursoId = Number(selectCurso.value);

    // matricular() (en main.js) comprueba plazas y matrículas repetidas
    const error = matricular(usuarioId, cursoId);
    if (error !== "") {
        mostrarMensaje(mensaje, error, "error");
        return;
    }

    mostrarMensaje(mensaje, `${nombreUsuario(usuarioId)} matriculado/a en "${nombreCurso(cursoId)}".`, "ok");
    rellenarSelects();
    pintarTabla();
});

// Cancelar una matrícula (delegación de eventos en el <tbody>)
tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button[data-accion='cancelar']");
    if (!boton) {
        return;
    }

    const id = Number(boton.dataset.id);
    const matricula = buscarPorId(matriculas, id);
    if (!confirm(`¿Cancelar la matrícula de ${nombreUsuario(matricula.usuarioId)} en "${nombreCurso(matricula.cursoId)}"?`)) {
        return;
    }

    cancelarMatricula(id);
    mostrarMensaje(mensaje, "Matrícula cancelada y plaza liberada.", "ok");
    rellenarSelects();
    pintarTabla();
});


// ---------- 5. AL CARGAR LA PÁGINA ----------
rellenarSelects();
pintarTabla();
