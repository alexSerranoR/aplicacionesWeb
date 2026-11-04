// ==========================================================
// aulas.js - LISTADO DE AULAS (paginas/aulas.html)
// ----------------------------------------------------------
// Crea las filas de la tabla a partir del array "aulas" y
// permite ver solo las disponibles con una casilla.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tablaAulas = document.querySelector("#tabla-aulas");
const casillaDisponibles = document.querySelector("#solo-disponibles");


// ---------- 2. PINTAR LA TABLA ----------
function pintarAulas() {
    // checked es true si la casilla está marcada
    const soloDisponibles = casillaDisponibles.checked;

    tablaAulas.textContent = "";

    aulas.forEach((aula) => {
        if (soloDisponibles && aula.estado !== "Disponible") {
            return; // nos saltamos esta aula
        }

        // Cuántos cursos activos se dan en esta aula
        const numCursos = cursos.filter((curso) => curso.aulaId === aula.id && curso.estado === "Activo").length;

        const fila = document.createElement("tr");
        crearCelda(fila, aula.nombre);
        crearCelda(fila, aula.edificio);
        crearCelda(fila, aula.planta);
        crearCelda(fila, aula.capacidad);
        crearCelda(fila, aula.equipamiento);
        crearCelda(fila, numCursos);

        // Columna de estado con una etiqueta de color
        const celdaEstado = crearCelda(fila, "");
        const etiqueta = document.createElement("span");
        etiqueta.classList.add("etiqueta");
        if (aula.estado !== "Disponible") {
            etiqueta.classList.add("etiqueta-aviso");
        }
        etiqueta.textContent = aula.estado;
        celdaEstado.appendChild(etiqueta);

        tablaAulas.appendChild(fila);
    });
}


// ---------- 3. EVENTOS ----------
casillaDisponibles.addEventListener("change", pintarAulas);


// ---------- 4. AL CARGAR LA PÁGINA ----------
pintarAulas();
