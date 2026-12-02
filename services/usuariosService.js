import * as usuariosDAO from "../dao/usuariosDAO.js";
import { crearError } from "../utils/error.js";

export async function listar() {
    return await usuariosDAO.listar();
}

export async function obtener(id) {
    const usuario = await usuariosDAO.buscarPorId(id);
    if (!usuario) {
        throw crearError(404, "El usuario no existe.");
    }
    return usuario;
}

export async function actualizar(id, datos, idAdmin) {
    await obtener(id);
    if (id === idAdmin && (!datos.activo || datos.rol !== "admin")) {
        throw crearError(400, "No puedes desactivarte ni quitarte el rol de administrador a ti mismo.");
    }
    await usuariosDAO.actualizar(id, datos);
}

export async function actualizarPerfil(id, datos) {
    await usuariosDAO.actualizarNombre(id, datos.nombre);
    if (datos.password) {
        await usuariosDAO.actualizarPassword(id, datos.password);
    }
    return await obtener(id);
}
