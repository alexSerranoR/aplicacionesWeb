// ==========================================================
// cursos.js - CATÁLOGO DE CURSOS (paginas/cursos.html)
// ----------------------------------------------------------
// 1. Pide los cursos al servidor con fetch("/api/cursos").
//    El servidor los lee de MariaDB y los devuelve en JSON.
// 2. Crea las tarjetas con el DOM (textContent, sin innerHTML
//    para los datos que llegan de la API).
// 3. Filtra las tarjetas con el buscador y el select de estado.
// 4. Si la API no responde, muestra un mensaje de error.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM Y DATOS ----------
const listaCursos = document.querySelector("#lista-cursos");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const selectEstado = document.querySelector("#estado");
const contador = document.querySelector("#contador-cursos");
const mensaje = document.querySelector("#mensaje-cursos");

// Aquí guardamos los cursos que devuelve la API
let cursosApi = [];


// ---------- 2. FUNCIONES QUE CREAN EL HTML ----------

// Crea un <p> con una etiqueta en negrita y un valor: "Docente: Laura Gómez"
function crearDato(etiqueta, valor) {
    const parrafo = document.createElement("p");
    const negrita = document.createElement("strong");
    negrita.textContent = `${etiqueta}: `;
    parrafo.append(negrita, valor);
    return parrafo;
}

// Crea y devuelve el <article> de un curso
function crearTarjetaCurso(curso) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    // Si no quedan plazas le añadimos una clase para verlo distinto
    if (curso.plazas_libres <= 0) {
        tarjeta.classList.add("completo");
    }

    // En la BD la imagen es una ruta relativa: "img/cursos/web.svg"
    const imagen = document.createElement("img");
    imagen.src = `../${curso.imagen}`;
    imagen.alt = `Cartel del curso ${curso.nombre}`;
    imagen.classList.add("tarjeta-imagen");

    const titulo = document.createElement("h2");
    titulo.textContent = curso.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = curso.descripcion;

    const docente = crearDato("Docente", curso.docente);
    const aula = crearDato("Aula", curso.aula);
    const fechas = crearDato("Fechas", `${formatearFecha(curso.fecha_inicio)} - ${formatearFecha(curso.fecha_fin)}`);

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    if (curso.plazas_libres <= 0) {
        etiqueta.textContent = "Completo";
        etiqueta.classList.add("etiqueta-aviso");
    } else {
        etiqueta.textContent = `${curso.plazas_libres} de ${curso.plazas}`;
    }
    const plazas = crearDato("Plazas libres", etiqueta);

    tarjeta.append(imagen, titulo, descripcion, docente, aula, fechas, plazas);
    return tarjeta;
}

// Pinta en la página los cursos activos que cumplen los filtros
function pintarCursos() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const estado = selectEstado.value;

    // En la BD el estado es 'activo' o 'inactivo'
    const cursosActivos = cursosApi.filter((curso) => curso.estado === "activo");
    const filtrados = cursosActivos.filter((curso) => {
        const coincideTexto = curso.nombre.toLowerCase().includes(texto);

        let coincideEstado = true;
        if (estado === "activo") {
            coincideEstado = curso.plazas_libres > 0;
        } else if (estado === "completo") {
            coincideEstado = curso.plazas_libres <= 0;
        }

        return coincideTexto && coincideEstado;
    });

    listaCursos.textContent = "";
    filtrados.forEach((curso) => {
        listaCursos.appendChild(crearTarjetaCurso(curso));
    });

    if (filtrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "No hay cursos que coincidan con la búsqueda.";
        listaCursos.appendChild(aviso);
    }

    contador.textContent = `Mostrando ${filtrados.length} de ${cursosActivos.length} cursos.`;
}


// ---------- 3. PEDIR LOS CURSOS A LA API CON FETCH ----------
function cargarCursos() {
    contador.textContent = "Cargando cursos...";

    fetch("/api/cursos")
        .then((respuesta) => {
            // Si el servidor responde con error (500, 404...) lo tratamos como fallo
            if (!respuesta.ok) {
                throw new Error(`Error HTTP ${respuesta.status}`);
            }
            return respuesta.json();
        })
        .then((cursos) => {
            cursosApi = cursos;
            ocultarMensaje(mensaje);
            pintarCursos();
        })
        .catch((error) => {
            // El servidor no está arrancado, MariaDB no responde...
            console.log("No se pudo cargar el catálogo:", error.message);
            contador.textContent = "";
            listaCursos.textContent = "";
            mostrarMensaje(mensaje, "No se ha podido cargar el catálogo de cursos. Comprueba que el servidor y MariaDB están arrancados.", "error");
        });
}


// ---------- 4. EVENTOS ----------
inputBuscar.addEventListener("input", pintarCursos);
selectEstado.addEventListener("change", pintarCursos);

// Si se pulsa Intro en el buscador, evitamos que el formulario recargue la página
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});


// ---------- 5. AL CARGAR LA PÁGINA ----------
cargarCursos();
