const listaCursos = document.querySelector("#lista-cursos");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const selectPlazas = document.querySelector("#filtro-plazas");
const selectOrdenar = document.querySelector("#ordenar");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");

let cursos = [];

function crearTarjetaCurso(curso) {
    const libres = curso.plazas - curso.matriculados;
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    if (libres <= 0) {
        tarjeta.classList.add("completo");
    }

    const imagen = document.createElement("img");
    imagen.src = `/${curso.imagen || "img/cursos/sin-imagen.png"}`;
    imagen.alt = `Imagen del curso ${curso.nombre}`;
    imagen.classList.add("tarjeta-imagen");

    const titulo = document.createElement("h2");
    titulo.textContent = curso.nombre;

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta");
    if (libres <= 0) {
        etiqueta.textContent = "Completo";
        etiqueta.classList.add("etiqueta-aviso");
    } else {
        etiqueta.textContent = `${libres} de ${curso.plazas}`;
    }

    const enlace = document.createElement("a");
    enlace.href = `detalle-curso.html?id=${curso.id_curso}`;
    enlace.classList.add("boton");
    enlace.textContent = "Ver detalle";
    enlace.setAttribute("aria-label", `Ver detalle de ${curso.nombre}`);

    tarjeta.append(
        imagen,
        titulo,
        crearDato("Docente", curso.docente),
        crearDato("Inicio", formatearFecha(curso.fecha_inicio)),
        crearDato("Plazas libres", etiqueta),
        enlace
    );
    return tarjeta;
}

function ordenarCursos(lista) {
    const orden = selectOrdenar.value;
    lista.sort((a, b) => {
        if (orden === "fecha") {
            return a.fecha_inicio.localeCompare(b.fecha_inicio);
        }
        if (orden === "plazas") {
            return (b.plazas - b.matriculados) - (a.plazas - a.matriculados);
        }
        return a.nombre.localeCompare(b.nombre);
    });
}

function pintarCursos() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const plazas = selectPlazas.value;
    const activos = cursos.filter((curso) => curso.estado === "activo");

    const filtrados = activos.filter((curso) => {
        const libres = curso.plazas - curso.matriculados;
        const coincideTexto = curso.nombre.toLowerCase().includes(texto);
        let coincidePlazas = true;
        if (plazas === "libres") {
            coincidePlazas = libres > 0;
        } else if (plazas === "completos") {
            coincidePlazas = libres <= 0;
        }
        return coincideTexto && coincidePlazas;
    });

    ordenarCursos(filtrados);

    listaCursos.textContent = "";
    filtrados.forEach((curso) => {
        listaCursos.appendChild(crearTarjetaCurso(curso));
    });
    contador.textContent = `Mostrando ${filtrados.length} de ${activos.length} cursos.`;
}

function guardarFiltros() {
    sessionStorage.setItem("busquedaCursos", inputBuscar.value);
    localStorage.setItem("filtrosCursos", JSON.stringify({ plazas: selectPlazas.value, orden: selectOrdenar.value }));
    pintarCursos();
}

function recuperarFiltros() {
    inputBuscar.value = sessionStorage.getItem("busquedaCursos") || "";
    const guardados = localStorage.getItem("filtrosCursos");
    if (guardados) {
        try {
            const filtros = JSON.parse(guardados);
            selectPlazas.value = filtros.plazas;
            selectOrdenar.value = filtros.orden;
        } catch (error) {
            localStorage.removeItem("filtrosCursos");
        }
    }
}

async function cargarCursos() {
    contador.textContent = "Cargando cursos...";
    try {
        cursos = await pedirApi("/api/cursos");
        pintarCursos();
    } catch (error) {
        contador.textContent = "";
        mostrarMensaje(mensaje, `No se ha podido cargar el catálogo. ${error.message}`, "error");
    }
}

inputBuscar.addEventListener("input", guardarFiltros);
selectPlazas.addEventListener("change", guardarFiltros);
selectOrdenar.addEventListener("change", guardarFiltros);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

recuperarFiltros();
cargarCursos();
