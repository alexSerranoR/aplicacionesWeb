const mensaje = document.querySelector("#mensaje");
const graficaCursos = document.querySelector("#grafica-cursos");
const graficaAulas = document.querySelector("#grafica-aulas");

function crearBarra(texto, valor, porcentaje) {
    const item = document.createElement("li");

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("grafica-texto");
    etiqueta.textContent = `${texto}: ${valor}`;

    const fondo = document.createElement("div");
    fondo.classList.add("grafica-fondo");
    const barra = document.createElement("div");
    barra.classList.add("grafica-barra");
    barra.style.width = `${Math.min(porcentaje, 100)}%`;
    fondo.appendChild(barra);

    item.append(etiqueta, fondo);
    return item;
}

function pintarEstadisticas(datos) {
    document.querySelector("#num-alumnos").textContent = datos.totales.alumnos;
    document.querySelector("#num-cursos").textContent = datos.totales.cursos;
    document.querySelector("#num-docentes").textContent = datos.totales.docentes;
    document.querySelector("#num-aulas").textContent = datos.totales.aulas;
    document.querySelector("#num-matriculas").textContent = datos.totales.matriculas;
    document.querySelector("#num-ocupacion").textContent = `${datos.ocupacionMedia}%`;

    graficaCursos.textContent = "";
    datos.cursos.forEach((curso) => {
        const porcentaje = (curso.matriculados * 100) / curso.plazas;
        graficaCursos.appendChild(crearBarra(curso.nombre, `${curso.matriculados} de ${curso.plazas} plazas`, porcentaje));
    });

    graficaAulas.textContent = "";
    datos.aulas.forEach((aula) => {
        graficaAulas.appendChild(crearBarra(aula.nombre, `${aula.ocupacion}%`, aula.ocupacion));
    });
}

async function cargarEstadisticas() {
    try {
        pintarEstadisticas(await pedirApi("/api/estadisticas"));
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

cargarEstadisticas();
