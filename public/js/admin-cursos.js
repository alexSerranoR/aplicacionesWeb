const tabla = document.querySelector("#tabla");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector("#formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#boton-guardar");
const botonCancelar = document.querySelector("#boton-cancelar");

const inputNombre = document.querySelector("#curso-nombre");
const selectDocente = document.querySelector("#curso-docente");
const selectAula = document.querySelector("#curso-aula");
const inputPlazas = document.querySelector("#curso-plazas");
const inputInicio = document.querySelector("#curso-inicio");
const inputFin = document.querySelector("#curso-fin");
const inputHorario = document.querySelector("#curso-horario");
const selectEstado = document.querySelector("#curso-estado");
const inputImagen = document.querySelector("#curso-imagen");
const inputDescripcion = document.querySelector("#curso-descripcion");

let cursos = [];
let idEditando = null;

function pintarTabla() {
    tabla.textContent = "";
    cursos.forEach((curso) => {
        const fila = document.createElement("tr");
        if (curso.id_curso === idEditando) {
            fila.classList.add("editando");
        }
        crearCelda(fila, curso.nombre);
        crearCelda(fila, curso.docente);
        crearCelda(fila, curso.aula);
        crearCelda(fila, `${curso.matriculados} / ${curso.plazas}`);
        crearCelda(fila, curso.estado === "activo" ? "Activo" : "Inactivo");
        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", curso.id_curso, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", curso.id_curso, true)
        );
        tabla.appendChild(fila);
    });
    contador.textContent = `Hay ${cursos.length} cursos.`;
}

function validarFormulario() {
    const errores = [];
    const plazas = Number(inputPlazas.value);

    if (inputNombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (!Number.isInteger(plazas) || plazas < 1) {
        errores.push("Las plazas deben ser un número entero mayor que 0.");
        marcarCampo(inputPlazas, true);
    }
    if (inputInicio.value === "") {
        errores.push("Indica la fecha de inicio.");
        marcarCampo(inputInicio, true);
    }
    if (inputFin.value === "" || inputFin.value < inputInicio.value) {
        errores.push("La fecha de fin es obligatoria y no puede ser anterior a la de inicio.");
        marcarCampo(inputFin, true);
    }
    return errores;
}

function limpiarFormulario() {
    formulario.reset();
    limpiarMarcas(formulario);
    idEditando = null;
    tituloFormulario.textContent = "Nuevo curso";
    botonGuardar.textContent = "Guardar curso";
    botonCancelar.classList.add("oculto");
}

function cargarEnFormulario(curso) {
    inputNombre.value = curso.nombre;
    selectDocente.value = curso.id_docente;
    selectAula.value = curso.id_aula;
    inputPlazas.value = curso.plazas;
    inputInicio.value = curso.fecha_inicio;
    inputFin.value = curso.fecha_fin;
    inputHorario.value = curso.horario || "";
    selectEstado.value = curso.estado;
    inputDescripcion.value = curso.descripcion || "";
    inputImagen.value = "";

    idEditando = curso.id_curso;
    tituloFormulario.textContent = `Editar curso: ${curso.nombre}`;
    botonGuardar.textContent = "Actualizar curso";
    botonCancelar.classList.remove("oculto");
    inputNombre.focus();
}

async function cargarDatos() {
    try {
        const docentes = await pedirApi("/api/docentes");
        const aulas = await pedirApi("/api/aulas");
        rellenarSelect(selectDocente, docentes.filter((d) => d.activo), (d) => d.id_docente, (d) => d.nombre);
        rellenarSelect(selectAula, aulas.filter((a) => a.estado === "activa"), (a) => a.id_aula, (a) => `${a.nombre} (${a.capacidad} plazas)`);
        await cargarCursos();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

async function cargarCursos() {
    cursos = await pedirApi("/api/cursos");
    pintarTabla();
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    const errores = validarFormulario();
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    const texto = idEditando === null ? "¿Crear este curso?" : "¿Guardar los cambios del curso?";
    if (!confirm(texto)) {
        return;
    }

    const datos = new FormData(formulario);
    if (inputImagen.files.length === 0) {
        datos.delete("imagen");
    }

    try {
        let respuesta;
        if (idEditando === null) {
            respuesta = await pedirApi("/api/cursos", "POST", datos);
        } else {
            respuesta = await pedirApi(`/api/cursos/${idEditando}`, "PUT", datos);
        }
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        limpiarFormulario();
        await cargarCursos();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

botonCancelar.addEventListener("click", () => {
    limpiarFormulario();
    pintarTabla();
});

formulario.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});

tabla.addEventListener("click", async (event) => {
    const boton = event.target.closest("button");
    if (!boton) {
        return;
    }
    const id = Number(boton.dataset.id);
    const curso = cursos.find((c) => c.id_curso === id);

    if (boton.dataset.accion === "editar") {
        cargarEnFormulario(curso);
        pintarTabla();
    }

    if (boton.dataset.accion === "eliminar") {
        if (!confirm(`¿Eliminar el curso "${curso.nombre}"?`)) {
            return;
        }
        try {
            const respuesta = await pedirApi(`/api/cursos/${id}`, "DELETE");
            mostrarMensaje(mensaje, respuesta.mensaje, "ok");
            if (idEditando === id) {
                limpiarFormulario();
            }
            await cargarCursos();
        } catch (error) {
            mostrarMensaje(mensaje, error.message, "error");
        }
    }
});

cargarDatos();
