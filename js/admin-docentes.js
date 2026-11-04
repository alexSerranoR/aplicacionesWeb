// ==========================================================
// admin-docentes.js - GESTIÓN DE DOCENTES (paginas/admin-docentes.html)
// ----------------------------------------------------------
// Mismo funcionamiento que la gestión de cursos:
// tabla creada con el DOM + formulario para crear y editar +
// botones Editar / Eliminar con delegación de eventos.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tabla = document.querySelector("#tabla-admin");
const mensaje = document.querySelector("#mensaje-admin");
const formulario = document.querySelector("#form-admin");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#boton-guardar");
const botonCancelar = document.querySelector("#boton-cancelar");

const inputNombre = document.querySelector("#doc-nombre");
const inputApellidos = document.querySelector("#doc-apellidos");
const inputEspecialidad = document.querySelector("#doc-especialidad");
const inputCorreo = document.querySelector("#doc-correo");
const inputTelefono = document.querySelector("#doc-telefono");
const selectFoto = document.querySelector("#doc-foto");
const selectEstado = document.querySelector("#doc-estado");

// null = creando; un número = id del docente que se está editando
let idEditando = null;


// ---------- 2. PINTAR LA TABLA ----------
function pintarTabla() {
    tabla.textContent = "";

    docentes.forEach((docente) => {
        const fila = document.createElement("tr");
        if (docente.id === idEditando) {
            fila.classList.add("editando");
        }

        crearCelda(fila, `${docente.nombre} ${docente.apellidos}`);
        crearCelda(fila, docente.especialidad);
        crearCelda(fila, docente.correo);
        crearCelda(fila, docente.estado);

        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", docente.id, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", docente.id, true)
        );

        tabla.appendChild(fila);
    });
}


// ---------- 3. FORMULARIO ----------
function validarFormulario() {
    const errores = [];
    const correo = inputCorreo.value.trim();

    if (inputNombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (inputApellidos.value.trim() === "") {
        errores.push("Los apellidos son obligatorios.");
        marcarCampo(inputApellidos, true);
    }
    if (inputEspecialidad.value.trim() === "") {
        errores.push("La especialidad es obligatoria.");
        marcarCampo(inputEspecialidad, true);
    }
    if (!esCorreoValido(correo)) {
        errores.push("El correo no es válido.");
        marcarCampo(inputCorreo, true);
    } else if (docentes.find((d) => d.correo === correo && d.id !== idEditando)) {
        errores.push("Ya hay otro docente con ese correo.");
        marcarCampo(inputCorreo, true);
    }
    if (!esTelefonoValido(inputTelefono.value.trim())) {
        errores.push("El teléfono debe tener 9 números.");
        marcarCampo(inputTelefono, true);
    }

    return errores;
}

function limpiarFormulario() {
    formulario.reset();
    limpiarMarcas(formulario);
    idEditando = null;
    tituloFormulario.textContent = "Nuevo docente";
    botonGuardar.textContent = "Guardar docente";
    botonCancelar.classList.add("oculto");
}

function cargarEnFormulario(docente) {
    inputNombre.value = docente.nombre;
    inputApellidos.value = docente.apellidos;
    inputEspecialidad.value = docente.especialidad;
    inputCorreo.value = docente.correo;
    inputTelefono.value = docente.telefono;
    selectFoto.value = docente.foto;
    selectEstado.value = docente.estado;

    idEditando = docente.id;
    tituloFormulario.textContent = `Editar docente: ${docente.nombre} ${docente.apellidos}`;
    botonGuardar.textContent = "Actualizar docente";
    botonCancelar.classList.remove("oculto");
    inputNombre.focus();
}


// ---------- 4. EVENTOS DEL FORMULARIO ----------
formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    const errores = validarFormulario();
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    const datos = {
        nombre: inputNombre.value.trim(),
        apellidos: inputApellidos.value.trim(),
        especialidad: inputEspecialidad.value.trim(),
        correo: inputCorreo.value.trim(),
        telefono: inputTelefono.value.trim(),
        foto: selectFoto.value,
        estado: selectEstado.value
    };

    if (idEditando === null) {
        datos.id = siguienteId(docentes);
        docentes.push(datos);
        mostrarMensaje(mensaje, `Docente ${datos.nombre} ${datos.apellidos} añadido.`, "ok");
    } else {
        datos.id = idEditando;
        const posicion = docentes.findIndex((d) => d.id === idEditando);
        docentes[posicion] = datos;
        mostrarMensaje(mensaje, `Docente ${datos.nombre} ${datos.apellidos} actualizado.`, "ok");
    }

    limpiarFormulario();
    pintarTabla();
});

botonCancelar.addEventListener("click", () => {
    limpiarFormulario();
    pintarTabla();
});

formulario.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});


// ---------- 5. CLICK EN LA TABLA (delegación) ----------
tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (!boton) {
        return;
    }

    const id = Number(boton.dataset.id);
    const docente = buscarPorId(docentes, id);
    const nombre = `${docente.nombre} ${docente.apellidos}`;

    if (boton.dataset.accion === "editar") {
        cargarEnFormulario(docente);
        pintarTabla();
    }

    if (boton.dataset.accion === "eliminar") {
        // No se puede borrar un docente que tiene cursos asignados
        const susCursos = cursos.filter((c) => c.docenteId === id);
        if (susCursos.length > 0) {
            mostrarMensaje(mensaje, `No se puede eliminar a ${nombre}: imparte ${susCursos.length} curso(s). Cámbialos de docente primero.`, "error");
            return;
        }

        if (!confirm(`¿Eliminar a ${nombre}?`)) {
            return;
        }

        const posicion = docentes.findIndex((d) => d.id === id);
        docentes.splice(posicion, 1);
        if (idEditando === id) {
            limpiarFormulario();
        }
        mostrarMensaje(mensaje, `Docente ${nombre} eliminado.`, "ok");
        pintarTabla();
    }
});


// ---------- 6. AL CARGAR LA PÁGINA ----------
pintarTabla();
