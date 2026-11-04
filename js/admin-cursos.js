// ==========================================================
// admin-cursos.js - GESTIÓN DE CURSOS (paginas/admin-cursos.html)
// ----------------------------------------------------------
// CRUD completo sobre el array "cursos":
//   - Consultar: la tabla se crea con el DOM a partir del array.
//   - Crear:     el formulario añade un objeto nuevo (push).
//   - Editar:    el botón "Editar" carga el curso en el formulario
//                y al guardar se modifican sus propiedades.
//   - Eliminar:  el botón "Eliminar" lo quita del array (splice).
// Después de cada cambio volvemos a pintar la tabla.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tabla = document.querySelector("#tabla-admin");
const contador = document.querySelector("#contador-admin");
const mensaje = document.querySelector("#mensaje-admin");
const formulario = document.querySelector("#form-admin");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#boton-guardar");
const botonCancelar = document.querySelector("#boton-cancelar");

// Campos del formulario
const inputNombre = document.querySelector("#curso-nombre");
const selectDocente = document.querySelector("#curso-docente");
const selectAula = document.querySelector("#curso-aula");
const inputInicio = document.querySelector("#curso-inicio");
const inputFin = document.querySelector("#curso-fin");
const inputHorario = document.querySelector("#curso-horario");
const inputPlazas = document.querySelector("#curso-plazas");
const selectImagen = document.querySelector("#curso-imagen");
const selectEstado = document.querySelector("#curso-estado");
const inputDescripcion = document.querySelector("#curso-descripcion");

// Si vale null estamos creando; si tiene un id, estamos editando ese curso
let idEditando = null;


// ---------- 2. PINTAR LA TABLA ----------
function pintarTabla() {
    tabla.textContent = "";

    cursos.forEach((curso) => {
        const fila = document.createElement("tr");

        // Resaltamos la fila del curso que se está editando
        if (curso.id === idEditando) {
            fila.classList.add("editando");
        }

        crearCelda(fila, curso.nombre);
        crearCelda(fila, nombreDocente(curso.docenteId));
        crearCelda(fila, nombreAula(curso.aulaId));
        crearCelda(fila, curso.plazas);
        crearCelda(fila, curso.estado);

        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", curso.id, false),
            " ",
            crearBotonAccion("Eliminar", "eliminar", curso.id, true)
        );

        tabla.appendChild(fila);
    });

    contador.textContent = `Hay ${cursos.length} cursos registrados.`;
}


// ---------- 3. FORMULARIO: LEER, VALIDAR Y LIMPIAR ----------

// Valida los campos y devuelve un array de errores
function validarFormulario() {
    const errores = [];
    const nombre = inputNombre.value.trim();
    const plazas = Number(inputPlazas.value);

    if (nombre === "") {
        errores.push("El nombre del curso es obligatorio.");
        marcarCampo(inputNombre, true);
    } else {
        // No puede haber dos cursos con el mismo nombre (salvo el que editamos)
        const repetido = cursos.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase() && c.id !== idEditando);
        if (repetido) {
            errores.push("Ya existe un curso con ese nombre.");
            marcarCampo(inputNombre, true);
        }
    }

    if (inputInicio.value === "") {
        errores.push("Indica la fecha de inicio.");
        marcarCampo(inputInicio, true);
    }
    if (inputFin.value === "") {
        errores.push("Indica la fecha de finalización.");
        marcarCampo(inputFin, true);
    }
    // Las fechas "AAAA-MM-DD" se pueden comparar como texto
    if (inputInicio.value !== "" && inputFin.value !== "" && inputFin.value < inputInicio.value) {
        errores.push("La fecha de finalización no puede ser anterior a la de inicio.");
        marcarCampo(inputFin, true);
    }

    if (inputPlazas.value === "" || !Number.isInteger(plazas) || plazas < 0) {
        errores.push("Las plazas deben ser un número entero mayor o igual que 0.");
        marcarCampo(inputPlazas, true);
    }

    return errores;
}

// Deja el formulario vacío y en modo "nuevo curso"
function limpiarFormulario() {
    formulario.reset();
    limpiarMarcas(formulario);
    idEditando = null;
    tituloFormulario.textContent = "Nuevo curso";
    botonGuardar.textContent = "Guardar curso";
    botonCancelar.classList.add("oculto");
}

// Copia los datos de un curso en el formulario para editarlo
function cargarEnFormulario(curso) {
    inputNombre.value = curso.nombre;
    selectDocente.value = curso.docenteId;
    selectAula.value = curso.aulaId;
    inputInicio.value = curso.inicio;
    inputFin.value = curso.fin;
    inputHorario.value = curso.horario;
    inputPlazas.value = curso.plazas;
    selectImagen.value = curso.imagen;
    selectEstado.value = curso.estado;
    inputDescripcion.value = curso.descripcion;

    idEditando = curso.id;
    tituloFormulario.textContent = `Editar curso: ${curso.nombre}`;
    botonGuardar.textContent = "Actualizar curso";
    botonCancelar.classList.remove("oculto");

    // Llevamos al usuario hasta el formulario
    inputNombre.focus();
}


// ---------- 4. EVENTO SUBMIT: CREAR O ACTUALIZAR ----------
formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    const errores = validarFormulario();
    if (errores.length > 0) {
        mostrarMensaje(mensaje, errores, "error");
        return;
    }

    // Objeto con los datos del formulario
    const datos = {
        nombre: inputNombre.value.trim(),
        descripcion: inputDescripcion.value.trim(),
        docenteId: Number(selectDocente.value),
        aulaId: Number(selectAula.value),
        inicio: inputInicio.value,
        fin: inputFin.value,
        horario: inputHorario.value.trim(),
        plazas: Number(inputPlazas.value),
        imagen: selectImagen.value,
        estado: selectEstado.value
    };

    if (idEditando === null) {
        // CREAR: le damos un id y lo añadimos al final del array
        datos.id = siguienteId(cursos);
        cursos.push(datos);
        mostrarMensaje(mensaje, `Curso "${datos.nombre}" creado.`, "ok");
    } else {
        // EDITAR: mantenemos el mismo id y sustituimos el objeto en su posición del array
        datos.id = idEditando;
        const posicion = cursos.findIndex((c) => c.id === idEditando);
        cursos[posicion] = datos;
        mostrarMensaje(mensaje, `Curso "${datos.nombre}" actualizado.`, "ok");
    }

    limpiarFormulario();
    pintarTabla();
});

botonCancelar.addEventListener("click", () => {
    limpiarFormulario();
    pintarTabla();
});

// Al escribir en un campo le quitamos la marca roja
formulario.addEventListener("input", (event) => {
    marcarCampo(event.target, false);
});


// ---------- 5. EVENTO CLICK EN LA TABLA (delegación) ----------
// Un solo listener en el <tbody> para todos los botones "Editar" y "Eliminar".
tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (!boton) {
        return;
    }

    // dataset lee los atributos data-accion y data-id del botón pulsado
    const accion = boton.dataset.accion;
    const id = Number(boton.dataset.id);
    const curso = buscarPorId(cursos, id);

    if (accion === "editar") {
        cargarEnFormulario(curso);
        pintarTabla();
    }

    if (accion === "eliminar") {
        // No dejamos borrar un curso con alumnos matriculados
        const tieneAlumnos = matriculas.some((m) => m.cursoId === id && m.estado === "Activa");
        if (tieneAlumnos) {
            mostrarMensaje(mensaje, `No se puede eliminar "${curso.nombre}" porque tiene matrículas activas.`, "error");
            return;
        }

        if (!confirm(`¿Eliminar el curso "${curso.nombre}"?`)) {
            return;
        }

        // findIndex nos da la posición y splice lo quita del array
        const posicion = cursos.findIndex((c) => c.id === id);
        cursos.splice(posicion, 1);

        if (idEditando === id) {
            limpiarFormulario();
        }
        mostrarMensaje(mensaje, `Curso "${curso.nombre}" eliminado.`, "ok");
        pintarTabla();
    }
});


// ---------- 6. AL CARGAR LA PÁGINA ----------
// Rellenamos los select con los docentes y aulas que existen en los datos
rellenarSelect(selectDocente, docentes, (d) => `${d.nombre} ${d.apellidos}`);
rellenarSelect(selectAula, aulas, (a) => a.nombre);
pintarTabla();
