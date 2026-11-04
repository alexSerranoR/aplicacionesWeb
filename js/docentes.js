// ==========================================================
// docentes.js - LISTADO DE DOCENTES (paginas/docentes.html)
// ----------------------------------------------------------
// 1. Rellena el select de especialidades con los datos.
// 2. Crea una tarjeta por cada docente activo.
// 3. Filtra por nombre y por especialidad.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const listaDocentes = document.querySelector("#lista-docentes");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar-docente");
const selectEspecialidad = document.querySelector("#especialidad");
const contador = document.querySelector("#contador-docentes");


// ---------- 2. FUNCIONES ----------

// Añade al select una opción por cada especialidad (sin repetir)
function rellenarEspecialidades() {
    const especialidades = [];
    docentes.forEach((docente) => {
        if (!especialidades.includes(docente.especialidad)) {
            especialidades.push(docente.especialidad);
        }
    });

    especialidades.forEach((especialidad) => {
        const opcion = document.createElement("option");
        opcion.value = especialidad;
        opcion.textContent = especialidad;
        selectEspecialidad.appendChild(opcion);
    });
}

// Crea la tarjeta de un docente
function crearTarjetaDocente(docente) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta", "docente");

    const foto = document.createElement("img");
    foto.src = `../img/docentes/${docente.foto}`;
    foto.alt = `Fotografía de ${docente.nombre} ${docente.apellidos}`;
    foto.classList.add("foto-docente");

    const titulo = document.createElement("h2");
    titulo.textContent = `${docente.nombre} ${docente.apellidos}`;

    const especialidad = document.createElement("p");
    especialidad.innerHTML = "<strong>Especialidad:</strong> ";
    especialidad.append(docente.especialidad);

    const correo = document.createElement("p");
    correo.innerHTML = "<strong>Correo:</strong> ";
    correo.append(docente.correo);

    // Relacionamos datos: buscamos los cursos activos que imparte este docente
    const susCursos = cursos.filter((curso) => curso.docenteId === docente.id && curso.estado === "Activo");
    const imparte = document.createElement("p");
    imparte.innerHTML = "<strong>Imparte:</strong> ";
    if (susCursos.length === 0) {
        imparte.append("ningún curso ahora mismo");
    } else {
        // map() saca solo el nombre de cada curso y join() los une con comas
        imparte.append(susCursos.map((curso) => curso.nombre).join(", "));
    }

    tarjeta.append(foto, titulo, especialidad, correo, imparte);
    return tarjeta;
}

// Pinta las tarjetas de los docentes que cumplen los filtros
function pintarDocentes() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const especialidad = selectEspecialidad.value;

    const activos = docentes.filter((docente) => docente.estado === "Activo");
    const filtrados = activos.filter((docente) => {
        const nombreCompleto = `${docente.nombre} ${docente.apellidos}`.toLowerCase();
        const coincideTexto = nombreCompleto.includes(texto);
        const coincideEspecialidad = especialidad === "todas" || docente.especialidad === especialidad;
        return coincideTexto && coincideEspecialidad;
    });

    listaDocentes.textContent = "";
    filtrados.forEach((docente) => {
        listaDocentes.appendChild(crearTarjetaDocente(docente));
    });

    if (filtrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "No hay docentes que coincidan con la búsqueda.";
        listaDocentes.appendChild(aviso);
    }

    contador.textContent = `Mostrando ${filtrados.length} de ${activos.length} docentes.`;
}


// ---------- 3. EVENTOS ----------
inputBuscar.addEventListener("input", pintarDocentes);
selectEspecialidad.addEventListener("change", pintarDocentes);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});


// ---------- 4. AL CARGAR LA PÁGINA ----------
rellenarEspecialidades();
pintarDocentes();
