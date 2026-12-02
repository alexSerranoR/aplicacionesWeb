import * as usuariosDAO from "../dao/usuariosDAO.js";
import { crearError } from "../utils/error.js";

export async function login(email, password) {
    const usuario = await usuariosDAO.buscarPorEmail(email);
    if (!usuario || usuario.password !== password) {
        throw crearError(401, "Correo o contraseña incorrectos.");
    }
    if (!usuario.activo) {
        throw crearError(403, "Tu cuenta está desactivada. Contacta con el centro.");
    }
    return {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
    };
}

export async function registrar(datos) {
    const existe = await usuariosDAO.buscarPorEmail(datos.email);
    if (existe) {
        throw crearError(409, "Ya existe una cuenta con ese correo.");
    }
    const usuario = {
        nombre: `${datos.nombre} ${datos.apellidos}`,
        email: datos.email,
        password: datos.password
    };
    return await usuariosDAO.crear(usuario);
}
