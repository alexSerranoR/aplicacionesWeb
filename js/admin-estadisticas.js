// ==========================================================
// admin-estadisticas.js - ESTADÍSTICAS (paginas/admin-estadisticas.html)
// ----------------------------------------------------------
// Calcula los indicadores recorriendo los arrays de datos y
// los escribe en la página. No hay números escritos a mano
// en el HTML.
// ==========================================================


// ---------- 1. INDICADORES ----------
// filter() devuelve un array nuevo; con .length sabemos cuántos elementos tiene
const numAlumnos = usuarios.filter((u) => u.rol === "Alumno").length;
const cursosActivos = cursos.filter((c) => c.estado === "Activo");
const matriculasActivas = matriculas.filter((m) => m.estado === "Activa");

// Sumamos las plazas libres de todos los cursos activos
let plazasLibres = 0;
cursosActivos.forEach((curso) => {
    plazasLibres = plazasLibres + curso.plazas;
});

document.querySelector("#num-alumnos").textContent = numAlumnos;
document.querySelector("#num-cursos").textContent = cursosActivos.length;
document.querySelector("#num-docentes").textContent = docentes.length;
document.querySelector("#num-aulas").textContent = aulas.length;
document.querySelector("#num-matriculas").textContent = matriculasActivas.length;
document.querySelector("#num-plazas").textContent = plazasLibres;


// ---------- 2. RANKING DE CURSOS ----------
// Creamos un array de objetos { nombre, total } con las matrículas activas de cada curso
const ranking = cursosActivos.map((curso) => {
    const total = matriculasActivas.filter((m) => m.cursoId === curso.id).length;
    return { nombre: curso.nombre, total: total };
});

// sort() ordena de mayor a menor número de matriculados
ranking.sort((a, b) => b.total - a.total);

// Creamos un <li> por cada curso
const lista = document.querySelector("#ranking-cursos");
ranking.forEach((elemento) => {
    const item = document.createElement("li");
    const palabra = elemento.total === 1 ? "alumno" : "alumnos";
    item.textContent = `${elemento.nombre} (${elemento.total} ${palabra})`;
    lista.appendChild(item);
});
