import * as estadisticasDAO from "../dao/estadisticasDAO.js";

export async function obtener() {
    const totales = await estadisticasDAO.totales();
    const cursos = await estadisticasDAO.cursosMasMatriculados();
    const aulas = await estadisticasDAO.ocupacionAulas();

    let suma = 0;
    let aulasConCursos = 0;
    aulas.forEach((aula) => {
        aula.ocupacion = 0;
        if (aula.cursos > 0) {
            aula.ocupacion = Math.round((aula.alumnos * 100) / (aula.capacidad * aula.cursos));
            suma = suma + aula.ocupacion;
            aulasConCursos++;
        }
    });

    let ocupacionMedia = 0;
    if (aulasConCursos > 0) {
        ocupacionMedia = Math.round(suma / aulasConCursos);
    }

    return { totales, cursos, aulas, ocupacionMedia };
}
