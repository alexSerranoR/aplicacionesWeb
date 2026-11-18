// ==========================================================
// utils/formatos.js - FUNCIONES DE AYUDA
// ----------------------------------------------------------
// Módulo propio: con "export" compartimos estas funciones
// para que app.js pueda usarlas con "import".
// ==========================================================

// Pasa una fecha "2026-11-03" a "03/11/2026"
export function formatearFecha(fecha) {
    const partes = fecha.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// Devuelve "Nombre Apellidos" del docente con ese id
export function nombreDocente(docentes, id) {
    const docente = docentes.find((d) => d.id === id);
    if (docente) {
        return docente.nombre + " " + docente.apellidos;
    }
    return "Sin docente";
}
