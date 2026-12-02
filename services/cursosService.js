import * as cursosDAO from "../dao/cursosDAO.js";
import * as docentesDAO from "../dao/docentesDAO.js";
import * as aulasDAO from "../dao/aulasDAO.js";
import { guardarImagen } from "../utils/imagenes.js";
import { crearError } from "../utils/error.js";

export async function listar() {
    return await cursosDAO.listar();
}

export async function obtener(id) {
    const curso = await cursosDAO.buscarPorId(id);
    if (!curso) {
        throw crearError(404, "El curso no existe.");
    }
    return curso;
}

export async function comprobarDocenteYAula(datos) {
    const docente = await docentesDAO.buscarPorId(datos.id_docente);
    if (!docente || !docente.activo) {
        throw crearError(400, "El docente no existe o está inactivo.");
    }
    const aula = await aulasDAO.buscarPorId(datos.id_aula);
    if (!aula || aula.estado !== "activa") {
        throw crearError(400, "El aula no existe o está inactiva.");
    }
    if (datos.plazas > aula.capacidad) {
        throw crearError(400, `El aula ${aula.nombre} solo tiene capacidad para ${aula.capacidad} alumnos.`);
    }
}

export async function crear(datos, archivo) {
    await comprobarDocenteYAula(datos);
    datos.imagen = null;
    if (archivo) {
        datos.imagen = await guardarImagen(archivo, "cursos");
    }
    return await cursosDAO.crear(datos);
}

export async function actualizar(id, datos, archivo) {
    const curso = await obtener(id);
    await comprobarDocenteYAula(datos);
    if (datos.plazas < curso.matriculados) {
        throw crearError(400, `El curso ya tiene ${curso.matriculados} alumnos matriculados.`);
    }
    datos.imagen = curso.imagen;
    if (archivo) {
        datos.imagen = await guardarImagen(archivo, "cursos");
    }
    await cursosDAO.actualizar(id, datos);
}

export async function eliminar(id) {
    await obtener(id);
    const matriculas = await cursosDAO.contarMatriculas(id);
    if (matriculas > 0) {
        throw crearError(409, "El curso tiene matrículas guardadas en el histórico. Desactívalo en lugar de eliminarlo.");
    }
    await cursosDAO.eliminar(id);
}
