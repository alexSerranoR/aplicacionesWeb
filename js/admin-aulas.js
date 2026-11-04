// ==========================================================
// admin-aulas.js - GESTIÓN DE AULAS (paginas/admin-aulas.html)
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

const inputNombre = document.querySelector("#aula-nombre");
const inputEdificio = document.querySelector("#aula-edificio");
const inputPlanta = document.querySelector("#aula-planta");
const inputCapacidad = document.querySelector("#aula-capacidad");
const selectEstado = document.querySelector("#aula-estado");
const inputEquipamiento = document.querySelector("#aula-equipamiento");

// null = creando; un número = id del aula que se está editando
let idEditando = null;


// ---------- 2. PINTAR LA TABLA ----------
function pintarTabla() {
    tabla.textContent = "";

    aulas.forEach((aula) => {
        const fila = document.createElement("tr");
        if (aula.id === idEditando) {
            fila.classList.add("editando");
        }

        crearCelda(fila, aula.nombre);
        crearCelda(fila, aula.edificio);
        crearCelda(fila, aula.planta);
        crearCelda(fila, aula.capacidad);
        crearCelda(fila, aula.estado);

        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", aula.id, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", aula.id, true)
        );

        tabla.appendChild(fila);
    });
}


// ---------- 3. FORMULARIO ----------
function validarFormulario() {
    const errores = [];
    const nombre = inputNombre.value.trim();
    const planta = Number(inputPlanta.value);
    const capacidad = Number(inputCapacidad.value);

    if (nombre === "") {
        errores.push("El nombre del aula es obligatorio.");
        marcarCampo(inputNombre, true);
    } else if (aulas.find((a) => a.nombre.toLowerCase() === nombre.toLowerCase() && a.id !== idEditando)) {
        errores.push("Ya existe un aula con ese nombre.");
        marcarCampo(inputNombre, true);
    }
    if (inputEdificio.value.trim() === "") {
        errores.push("Indica el edificio.");
        marcarCampo(inputEdificio, true);
    }
    if (inputPlanta.value === "" || !Number.isInteger(planta)) {
        errores.push("La planta debe ser un número entero.");
        marcarCampo(inputPlanta, true);
    }
    if (inputCapacidad.value === "" || !Number.isInteger(capacidad) || capacidad < 1) {
        errores.push("La capacidad debe ser un número entero mayor que 0.");
        marcarCampo(inputCapacidad, true);
    }

    return errores;
}

function limpiarFormulario() {
    formulario.reset();
    limpiarMarcas(formulario);
    idEditando = null;
    tituloFormulario.textContent = "Nueva aula";
    botonGuardar.textContent = "Guardar aula";
    botonCancelar.classList.add("oculto");
}

function cargarEnFormulario(aula) {
    inputNombre.value = aula.nombre;
    inputEdificio.value = aula.edificio;
    inputPlanta.value = aula.planta;
    inputCapacidad.value = aula.capacidad;
    selectEstado.value = aula.estado;
    inputEquipamiento.value = aula.equipamiento;

    idEditando = aula.id;
    tituloFormulario.textContent = `Editar aula: ${aula.nombre}`;
    botonGuardar.textContent = "Actualizar aula";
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
        edificio: inputEdificio.value.trim(),
        planta: Number(inputPlanta.value),
        capacidad: Number(inputCapacidad.value),
        equipamiento: inputEquipamiento.value.trim(),
        estado: selectEstado.value
    };

    if (idEditando === null) {
        datos.id = siguienteId(aulas);
        aulas.push(datos);
        mostrarMensaje(mensaje, `Aula "${datos.nombre}" añadida.`, "ok");
    } else {
        datos.id = idEditando;
        const posicion = aulas.findIndex((a) => a.id === idEditando);
        aulas[posicion] = datos;
        mostrarMensaje(mensaje, `Aula "${datos.nombre}" actualizada.`, "ok");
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
    const aula = buscarPorId(aulas, id);

    if (boton.dataset.accion === "editar") {
        cargarEnFormulario(aula);
        pintarTabla();
    }

    if (boton.dataset.accion === "eliminar") {
        // No se puede borrar un aula donde se imparte algún curso
        const susCursos = cursos.filter((c) => c.aulaId === id);
        if (susCursos.length > 0) {
            mostrarMensaje(mensaje, `No se puede eliminar "${aula.nombre}": tiene ${susCursos.length} curso(s) asignado(s).`, "error");
            return;
        }

        if (!confirm(`¿Eliminar el aula "${aula.nombre}"?`)) {
            return;
        }

        const posicion = aulas.findIndex((a) => a.id === id);
        aulas.splice(posicion, 1);
        if (idEditando === id) {
            limpiarFormulario();
        }
        mostrarMensaje(mensaje, `Aula "${aula.nombre}" eliminada.`, "ok");
        pintarTabla();
    }
});


// ---------- 6. AL CARGAR LA PÁGINA ----------
pintarTabla();
