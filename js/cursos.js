// ==========================================================
// cursos.js - CATÁLOGO DE CURSOS (paginas/cursos.html)
// ----------------------------------------------------------
// 1. Crea las tarjetas de los cursos a partir del array "cursos".
// 2. Filtra las tarjetas al escribir en el buscador o cambiar el estado.
// 3. Permite matricularse con el botón de cada tarjeta.
// ==========================================================


// ---------- 1. SELECCIONAMOS LOS ELEMENTOS DEL DOM ----------
const listaCursos = document.querySelector("#lista-cursos");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const selectEstado = document.querySelector("#estado");
const contador = document.querySelector("#contador-cursos");
const mensaje = document.querySelector("#mensaje-cursos");
const resumenLista = document.querySelector("#resumen-lista");


// ---------- 2. FUNCIONES QUE CREAN EL HTML ----------

// Crea y devuelve el <article> de un curso
function crearTarjetaCurso(curso) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    // Si no quedan plazas le añadimos una clase para verlo distinto
    if (curso.plazas === 0) {
        tarjeta.classList.add("completo");
    }

    const imagen = document.createElement("img");
    imagen.src = `../img/cursos/${curso.imagen}`;
    imagen.alt = `Cartel del curso ${curso.nombre}`;
    imagen.classList.add("tarjeta-imagen");

    const titulo = document.createElement("h2");
    titulo.textContent = curso.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = curso.descripcion;

    const docente = document.createElement("p");
    docente.innerHTML = "<strong>Docente:</strong> ";
    docente.append(nombreDocente(curso.docenteId));

    const plazas = document.createElement("p");
    plazas.innerHTML = "<strong>Plazas libres:</strong> ";
    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    if (curso.plazas === 0) {
        etiqueta.textContent = "Completo";
        etiqueta.classList.add("etiqueta-aviso");
    } else {
        etiqueta.textContent = curso.plazas;
    }
    plazas.appendChild(etiqueta);

    // Enlace al detalle: en la URL pasamos el id del curso (?id=2)
    const enlace = document.createElement("a");
    enlace.href = `detalle-curso.html?id=${curso.id}`;
    enlace.classList.add("boton");
    enlace.textContent = "Ver detalle";

    // Botón de matrícula: guardamos el id del curso en data-id
    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("boton", "btn-matricular");
    boton.dataset.id = curso.id;
    boton.textContent = "Matricularme";
    if (curso.plazas === 0) {
        boton.disabled = true;
    }

    const botones = document.createElement("div");
    botones.classList.add("botones");
    botones.append(enlace, boton);

    tarjeta.append(imagen, titulo, descripcion, docente, plazas, botones);
    return tarjeta;
}

// Pinta en la página los cursos que cumplen los filtros
function pintarCursos() {
    // Leemos lo que ha escrito/elegido el usuario
    const texto = inputBuscar.value.trim().toLowerCase();
    const estado = selectEstado.value;

    // filter() se queda solo con los cursos que cumplen las condiciones
    const cursosActivos = cursos.filter((curso) => curso.estado === "Activo");
    const filtrados = cursosActivos.filter((curso) => {
        const coincideTexto = curso.nombre.toLowerCase().includes(texto);

        let coincideEstado = true;
        if (estado === "activo") {
            coincideEstado = curso.plazas > 0;
        } else if (estado === "completo") {
            coincideEstado = curso.plazas === 0;
        }

        return coincideTexto && coincideEstado;
    });

    // Vaciamos el contenedor y añadimos una tarjeta por curso
    listaCursos.textContent = "";
    filtrados.forEach((curso) => {
        listaCursos.appendChild(crearTarjetaCurso(curso));
    });

    // Si no hay resultados lo indicamos
    if (filtrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "No hay cursos que coincidan con la búsqueda.";
        listaCursos.appendChild(aviso);
    }

    contador.textContent = `Mostrando ${filtrados.length} de ${cursosActivos.length} cursos.`;
}

// Pinta la lista de cursos en los que está matriculado el alumno
function pintarResumen() {
    resumenLista.textContent = "";

    const misMatriculas = matriculas.filter((m) => m.usuarioId === ID_USUARIO_ACTUAL && m.estado === "Activa");

    if (misMatriculas.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Todavía no estás matriculado en ningún curso.";
        resumenLista.appendChild(item);
        return;
    }

    misMatriculas.forEach((matricula) => {
        const item = document.createElement("li");
        item.textContent = `${nombreCurso(matricula.cursoId)} (desde el ${formatearFecha(matricula.fecha)})`;
        resumenLista.appendChild(item);
    });
}


// ---------- 3. EVENTOS ----------

// "input" salta cada vez que se escribe una letra en el buscador
inputBuscar.addEventListener("input", pintarCursos);

// "change" salta cuando se elige otra opción del select
selectEstado.addEventListener("change", pintarCursos);

// Si se pulsa Intro en el buscador, evitamos que el formulario recargue la página
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

// DELEGACIÓN DE EVENTOS: un solo "click" en el contenedor de las tarjetas.
// Con closest() averiguamos si se ha pulsado un botón "Matricularme".
listaCursos.addEventListener("click", (event) => {
    const boton = event.target.closest(".btn-matricular");
    if (!boton) {
        return;
    }

    const idCurso = Number(boton.dataset.id);
    const error = matricular(ID_USUARIO_ACTUAL, idCurso);

    if (error === "") {
        mostrarMensaje(mensaje, `Te has matriculado en "${nombreCurso(idCurso)}".`, "ok");
    } else {
        mostrarMensaje(mensaje, error, "error");
    }

    // Los datos han cambiado (plazas y matrículas): volvemos a pintar
    pintarCursos();
    pintarResumen();
});


// ---------- 4. AL CARGAR LA PÁGINA ----------
pintarCursos();
pintarResumen();
