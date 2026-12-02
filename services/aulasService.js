import * as aulasDAO from "../dao/aulasDAO.js";
import { crearError } from "../utils/error.js";

export async function listar() {
    return await aulasDAO.listar();
}

export async function obtener(id) {
    const aula = await aulasDAO.buscarPorId(id);
    if (!aula) {
        throw crearError(404, "El aula no existe.");
    }
    return aula;
}

export async function crear(datos) {
    return await aulasDAO.crear(datos);
}

export async function actualizar(id, datos) {
    await obtener(id);
    const maximo = await aulasDAO.maximoPlazas(id);
    if (maximo && datos.capacidad < maximo) {
        throw crearError(400, `Hay un curso en esta aula con ${maximo} plazas. La capacidad no puede ser menor.`);
    }
    await aulasDAO.actualizar(id, datos);
}

export async function eliminar(id) {
    await obtener(id);
    const cursos = await aulasDAO.contarCursos(id);
    if (cursos > 0) {
        throw crearError(409, "El aula tiene cursos asignados. Cámbialos de aula antes de eliminarla.");
    }
    await aulasDAO.eliminar(id);
}
