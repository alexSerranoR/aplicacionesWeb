import * as docentesDAO from "../dao/docentesDAO.js";
import { guardarImagen } from "../utils/imagenes.js";
import { crearError } from "../utils/error.js";

export async function listar() {
    return await docentesDAO.listar();
}

export async function obtener(id) {
    const docente = await docentesDAO.buscarPorId(id);
    if (!docente) {
        throw crearError(404, "El docente no existe.");
    }
    return docente;
}

export async function crear(datos, archivo) {
    datos.foto = null;
    if (archivo) {
        datos.foto = await guardarImagen(archivo, "docentes");
    }
    return await docentesDAO.crear(datos);
}

export async function actualizar(id, datos, archivo) {
    const docente = await obtener(id);
    datos.foto = docente.foto;
    if (archivo) {
        datos.foto = await guardarImagen(archivo, "docentes");
    }
    await docentesDAO.actualizar(id, datos);
}

export async function eliminar(id) {
    await obtener(id);
    const cursos = await docentesDAO.contarCursos(id);
    if (cursos > 0) {
        throw crearError(409, "El docente tiene cursos asignados. Reasígnalos a otro docente antes de eliminarlo.");
    }
    await docentesDAO.eliminar(id);
}
