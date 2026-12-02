const tabla = document.querySelector("#tabla");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector("#formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#boton-guardar");
const botonCancelar = document.querySelector("#boton-cancelar");

const inputNombre = document.querySelector("#doc-nombre");
const inputEspecialidad = document.querySelector("#doc-especialidad");
const inputEmail = document.querySelector("#doc-email");
const inputTelefono = document.querySelector("#doc-telefono");
const inputFoto = document.querySelector("#doc-foto");
const selectActivo = document.querySelector("#doc-activo");

let docentes = [];
let idEditando = null;

function pintarTabla() {
    tabla.textContent = "";
    docentes.forEach((docente) => {
        const fila = document.createElement("tr");
        if (docente.id_docente === idEditando) {
            fila.classList.add("editando");
        }
        crearCelda(fila, docente.nombre);
        crearCelda(fila, docente.especialidad);
        crearCelda(fila, docente.email);
        crearCelda(fila, docente.num_cursos);
        crearCelda(fila, docente.activo ? "Activo" : "Inactivo");
        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", docente.id_docente, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", docente.id_docente, true)
        );
        tabla.appendChild(fila);
    });
    contador.textContent = `Hay ${docentes.length} docentes.`;
}

function validarFormulario() {
    const errores = [];
    const telefono = inputTelefono.value.replaceAll(" ", "");

    if (inputNombre.value.trim() === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (inputEspecialidad.value.trim() === "") {
        errores.push("La especialidad es obligatoria.");
        marcarCampo(inputEspecialidad, true);
    }
    if (!esCorreoValido(inputEmail.value.trim())) {
        errores.push("El correo no tiene un formato válido.");
        marcarCampo(inputEmail, true);
    }
    if (telefono !== "" && (telefono.length !== 9 || isNaN(Number(telefono)))) {
        errores.push("El teléfono debe tener 9 cifras.");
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
    inputEspecialidad.value = docente.especialidad;
    inputEmail.value = docente.email;
    inputTelefono.value = docente.telefono || "";
    selectActivo.value = docente.activo;
    inputFoto.value = "";

    idEditando = docente.id_docente;
    tituloFormulario.textContent = `Editar docente: ${docente.nombre}`;
    botonGuardar.textContent = "Actualizar docente";
    botonCancelar.classList.remove("oculto");
    inputNombre.focus();
}

async function cargarDocentes() {
    try {
        docentes = await pedirApi("/api/docentes");
        pintarTabla();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    const errores = validarFormulario();
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    const texto = idEditando === null ? "¿Crear este docente?" : "¿Guardar los cambios del docente?";
    if (!confirm(texto)) {
        return;
    }

    const datos = new FormData(formulario);
    if (inputFoto.files.length === 0) {
        datos.delete("foto");
    }

    try {
        let respuesta;
        if (idEditando === null) {
            respuesta = await pedirApi("/api/docentes", "POST", datos);
        } else {
            respuesta = await pedirApi(`/api/docentes/${idEditando}`, "PUT", datos);
        }
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        limpiarFormulario();
        cargarDocentes();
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
    const docente = docentes.find((d) => d.id_docente === id);

    if (boton.dataset.accion === "editar") {
        cargarEnFormulario(docente);
        pintarTabla();
    }

    if (boton.dataset.accion === "eliminar") {
        if (!confirm(`¿Eliminar a ${docente.nombre}?`)) {
            return;
        }
        try {
            const respuesta = await pedirApi(`/api/docentes/${id}`, "DELETE");
            mostrarMensaje(mensaje, respuesta.mensaje, "ok");
            if (idEditando === id) {
                limpiarFormulario();
            }
            cargarDocentes();
        } catch (error) {
            mostrarMensaje(mensaje, error.message, "error");
        }
    }
});

cargarDocentes();
