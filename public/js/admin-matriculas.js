const tabla = document.querySelector("#tabla");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector("#formulario");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const selectFiltro = document.querySelector("#filtro-estado");
const selectAlumno = document.querySelector("#mat-alumno");
const selectCurso = document.querySelector("#mat-curso");

let matriculas = [];

function pintarTabla() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const filtro = selectFiltro.value;

    const filtradas = matriculas.filter((m) => {
        const coincideTexto = m.alumno.toLowerCase().includes(texto) || m.curso.toLowerCase().includes(texto);
        const coincideEstado = filtro === "todas" || m.estado === filtro;
        return coincideTexto && coincideEstado;
    });

    tabla.textContent = "";
    filtradas.forEach((matricula) => {
        const fila = document.createElement("tr");
        crearCelda(fila, matricula.alumno);
        crearCelda(fila, matricula.curso);
        crearCelda(fila, formatearFecha(matricula.fecha_matricula));
        crearCelda(fila, matricula.estado === "activa" ? "Activa" : "Cancelada");
        const acciones = crearCelda(fila, "");
        if (matricula.estado === "activa") {
            acciones.appendChild(crearBotonAccion("Cancelar", "cancelar", matricula.id_matricula, true));
        }
        tabla.appendChild(fila);
    });
    contador.textContent = `Mostrando ${filtradas.length} de ${matriculas.length} matrículas.`;
}

async function cargarMatriculas() {
    matriculas = await pedirApi("/api/matriculas");
    pintarTabla();
}

async function cargarDatos() {
    try {
        const usuarios = await pedirApi("/api/usuarios");
        const cursos = await pedirApi("/api/cursos");
        const alumnos = usuarios.filter((u) => u.rol === "alumno" && u.activo);
        const activos = cursos.filter((c) => c.estado === "activo");
        rellenarSelect(selectAlumno, alumnos, (u) => u.id_usuario, (u) => `${u.nombre} (${u.email})`);
        rellenarSelect(selectCurso, activos, (c) => c.id_curso, (c) => `${c.nombre} (${c.plazas - c.matriculados} libres)`);
        await cargarMatriculas();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!confirm("¿Matricular a este alumno en el curso?")) {
        return;
    }
    const datos = {
        id_usuario: Number(selectAlumno.value),
        id_curso: Number(selectCurso.value)
    };
    try {
        const respuesta = await pedirApi("/api/matriculas", "POST", datos);
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        cargarDatos();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

tabla.addEventListener("click", async (event) => {
    const boton = event.target.closest("button");
    if (!boton || !confirm("¿Cancelar esta matrícula?")) {
        return;
    }
    try {
        const respuesta = await pedirApi(`/api/matriculas/${boton.dataset.id}/cancelar`, "PUT");
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        cargarDatos();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

inputBuscar.addEventListener("input", pintarTabla);
selectFiltro.addEventListener("change", pintarTabla);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

cargarDatos();
