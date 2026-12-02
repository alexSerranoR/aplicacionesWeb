const listaDocentes = document.querySelector("#lista-docentes");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");

let docentes = [];

function crearTarjetaDocente(docente) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta", "docente");

    const foto = document.createElement("img");
    foto.src = `/${docente.foto || "img/docentes/sin-foto.png"}`;
    foto.alt = `Foto de ${docente.nombre}`;
    foto.classList.add("foto-docente");

    const nombre = document.createElement("h2");
    nombre.textContent = docente.nombre;

    const especialidad = document.createElement("p");
    especialidad.textContent = docente.especialidad;

    const correo = document.createElement("a");
    correo.href = `mailto:${docente.email}`;
    correo.textContent = docente.email;

    tarjeta.append(foto, nombre, especialidad, correo, crearDato("Cursos", docente.num_cursos));
    return tarjeta;
}

function pintarDocentes() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const activos = docentes.filter((docente) => docente.activo);
    const filtrados = activos.filter((docente) => {
        return docente.nombre.toLowerCase().includes(texto) || docente.especialidad.toLowerCase().includes(texto);
    });

    listaDocentes.textContent = "";
    filtrados.forEach((docente) => {
        listaDocentes.appendChild(crearTarjetaDocente(docente));
    });
    contador.textContent = `Mostrando ${filtrados.length} de ${activos.length} docentes.`;
}

async function cargarDocentes() {
    try {
        docentes = await pedirApi("/api/docentes");
        pintarDocentes();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

inputBuscar.addEventListener("input", pintarDocentes);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

cargarDocentes();
