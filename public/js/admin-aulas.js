const tabla = document.querySelector("#tabla");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector("#formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#boton-guardar");
const botonCancelar = document.querySelector("#boton-cancelar");

const inputNombre = document.querySelector("#aula-nombre");
const inputEdificio = document.querySelector("#aula-edificio");
const inputPlanta = document.querySelector("#aula-planta");
const inputCapacidad = document.querySelector("#aula-capacidad");
const selectEstado = document.querySelector("#aula-estado");
const inputEquipamiento = document.querySelector("#aula-equipamiento");

let aulas = [];
let idEditando = null;

function pintarTabla() {
    tabla.textContent = "";
    aulas.forEach((aula) => {
        const fila = document.createElement("tr");
        if (aula.id_aula === idEditando) {
            fila.classList.add("editando");
        }
        crearCelda(fila, aula.nombre);
        crearCelda(fila, aula.edificio);
        crearCelda(fila, aula.planta || "-");
        crearCelda(fila, aula.capacidad);
        crearCelda(fila, aula.num_cursos);
        crearCelda(fila, aula.estado === "activa" ? "Activa" : "Inactiva");
        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", aula.id_aula, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", aula.id_aula, true)
        );
        tabla.appendChild(fila);
    });
    contador.textContent = `Hay ${aulas.length} aulas.`;
}

function leerFormulario() {
    return {
        nombre: inputNombre.value.trim(),
        edificio: inputEdificio.value.trim(),
        planta: inputPlanta.value.trim(),
        capacidad: Number(inputCapacidad.value),
        estado: selectEstado.value,
        equipamiento: inputEquipamiento.value.trim()
    };
}

function validarFormulario(datos) {
    const errores = [];
    if (datos.nombre === "") {
        errores.push("El nombre es obligatorio.");
        marcarCampo(inputNombre, true);
    }
    if (datos.edificio === "") {
        errores.push("El edificio es obligatorio.");
        marcarCampo(inputEdificio, true);
    }
    if (!Number.isInteger(datos.capacidad) || datos.capacidad < 1) {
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
    inputPlanta.value = aula.planta || "";
    inputCapacidad.value = aula.capacidad;
    selectEstado.value = aula.estado;
    inputEquipamiento.value = aula.equipamiento || "";

    idEditando = aula.id_aula;
    tituloFormulario.textContent = `Editar aula: ${aula.nombre}`;
    botonGuardar.textContent = "Actualizar aula";
    botonCancelar.classList.remove("oculto");
    inputNombre.focus();
}

async function cargarAulas() {
    try {
        aulas = await pedirApi("/api/aulas");
        pintarTabla();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    const datos = leerFormulario();
    const errores = validarFormulario(datos);
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    const texto = idEditando === null ? "¿Crear esta aula?" : "¿Guardar los cambios del aula?";
    if (!confirm(texto)) {
        return;
    }

    try {
        let respuesta;
        if (idEditando === null) {
            respuesta = await pedirApi("/api/aulas", "POST", datos);
        } else {
            respuesta = await pedirApi(`/api/aulas/${idEditando}`, "PUT", datos);
        }
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        limpiarFormulario();
        cargarAulas();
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
    const aula = aulas.find((a) => a.id_aula === id);

    if (boton.dataset.accion === "editar") {
        cargarEnFormulario(aula);
        pintarTabla();
    }

    if (boton.dataset.accion === "eliminar") {
        if (!confirm(`¿Eliminar el aula "${aula.nombre}"?`)) {
            return;
        }
        try {
            const respuesta = await pedirApi(`/api/aulas/${id}`, "DELETE");
            mostrarMensaje(mensaje, respuesta.mensaje, "ok");
            if (idEditando === id) {
                limpiarFormulario();
            }
            cargarAulas();
        } catch (error) {
            mostrarMensaje(mensaje, error.message, "error");
        }
    }
});

cargarAulas();
