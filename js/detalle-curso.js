// ==========================================================
// detalle-curso.js - DETALLE DE UN CURSO (paginas/detalle-curso.html)
// ----------------------------------------------------------
// El catálogo enlaza a "detalle-curso.html?id=2". Leemos ese id
// de la URL, buscamos el curso en el array y escribimos sus
// datos en la página. También permite matricularse.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const imagenCurso = document.querySelector("#detalle-imagen");
const nombre = document.querySelector("#detalle-nombre");
const descripcion = document.querySelector("#detalle-descripcion");
const docente = document.querySelector("#detalle-docente");
const aula = document.querySelector("#detalle-aula");
const fechas = document.querySelector("#detalle-fechas");
const horario = document.querySelector("#detalle-horario");
const plazas = document.querySelector("#detalle-plazas");
const estado = document.querySelector("#detalle-estado");
const mensaje = document.querySelector("#mensaje-detalle");
const botonMatricular = document.querySelector("#boton-matricular");


// ---------- 2. ¿QUÉ CURSO HAY QUE MOSTRAR? ----------
// location.search es la parte de la URL que va desde el "?" (por ejemplo "?id=2").
// URLSearchParams nos permite leer el valor de "id" fácilmente.
const parametros = new URLSearchParams(location.search);
const idCurso = Number(parametros.get("id"));
const curso = buscarPorId(cursos, idCurso);


// ---------- 3. ESCRIBIR LOS DATOS EN LA PÁGINA ----------
function pintarDetalle() {
    // Si el id no existe, avisamos y escondemos el botón
    if (!curso) {
        nombre.textContent = "Curso no encontrado";
        descripcion.textContent = "Vuelve al catálogo y elige un curso.";
        imagenCurso.classList.add("oculto");
        botonMatricular.classList.add("oculto");
        document.querySelector(".detalle").classList.add("oculto");
        return;
    }

    // Cambiamos también el título de la pestaña del navegador
    document.title = `${curso.nombre} | Centro de formación`;

    imagenCurso.src = `../img/cursos/${curso.imagen}`;
    imagenCurso.alt = `Cartel del curso ${curso.nombre}`;
    nombre.textContent = curso.nombre;
    descripcion.textContent = curso.descripcion;
    docente.textContent = nombreDocente(curso.docenteId);
    aula.textContent = nombreAula(curso.aulaId);
    fechas.textContent = `Del ${formatearFecha(curso.inicio)} al ${formatearFecha(curso.fin)}`;
    horario.textContent = curso.horario;
    estado.textContent = curso.estado;

    if (curso.plazas === 0) {
        plazas.textContent = "Completo";
        botonMatricular.disabled = true;
    } else {
        plazas.textContent = curso.plazas;
    }
}


// ---------- 4. EVENTO: MATRICULARSE ----------
botonMatricular.addEventListener("click", () => {
    const error = matricular(ID_USUARIO_ACTUAL, curso.id);

    if (error === "") {
        mostrarMensaje(mensaje, "Matrícula realizada correctamente. Puedes verla en \"Mis matrículas\".", "ok");
        botonMatricular.disabled = true;
    } else {
        mostrarMensaje(mensaje, error, "error");
    }

    // Las plazas han cambiado: volvemos a pintar el detalle
    pintarDetalle();
});


// ---------- 5. AL CARGAR LA PÁGINA ----------
pintarDetalle();
