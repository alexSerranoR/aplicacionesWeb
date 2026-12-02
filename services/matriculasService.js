import pool from "../config/db.js";
import * as matriculasDAO from "../dao/matriculasDAO.js";
import * as usuariosDAO from "../dao/usuariosDAO.js";
import { crearError } from "../utils/error.js";

export async function listarTodas() {
    return await matriculasDAO.listarTodas();
}

export async function listarPorUsuario(idUsuario) {
    return await matriculasDAO.listarPorUsuario(idUsuario);
}

export async function matricular(idUsuario, idCurso) {
    const usuario = await usuariosDAO.buscarPorId(idUsuario);
    if (!usuario) {
        throw crearError(404, "El alumno no existe.");
    }
    if (usuario.rol !== "alumno") {
        throw crearError(400, "Solo los alumnos pueden matricularse.");
    }
    if (!usuario.activo) {
        throw crearError(400, "El usuario está desactivado.");
    }

    const conexion = await pool.getConnection();
    try {
        await conexion.beginTransaction();

        const curso = await matriculasDAO.bloquearCurso(conexion, idCurso);
        if (!curso) {
            throw crearError(404, "El curso no existe.");
        }
        if (curso.estado !== "activo") {
            throw crearError(400, "El curso no está activo.");
        }

        const matricula = await matriculasDAO.buscarPorUsuarioYCurso(conexion, idUsuario, idCurso);
        if (matricula && matricula.estado === "activa") {
            throw crearError(409, "Ya hay una matrícula activa en este curso.");
        }

        const ocupadas = await matriculasDAO.contarActivas(conexion, idCurso);
        if (ocupadas >= curso.plazas) {
            throw crearError(409, "No quedan plazas libres en este curso.");
        }

        if (matricula) {
            await matriculasDAO.reactivar(conexion, matricula.id_matricula);
        } else {
            await matriculasDAO.crear(conexion, idUsuario, idCurso);
        }
        await conexion.commit();
    } catch (error) {
        await conexion.rollback();
        throw error;
    } finally {
        conexion.release();
    }
}

export async function cancelar(id, usuario) {
    const matricula = await matriculasDAO.buscarPorId(id);
    if (!matricula) {
        throw crearError(404, "La matrícula no existe.");
    }
    if (usuario.rol !== "admin" && matricula.id_usuario !== usuario.id_usuario) {
        throw crearError(403, "No puedes cancelar la matrícula de otro alumno.");
    }
    if (matricula.estado === "cancelada") {
        throw crearError(400, "La matrícula ya estaba cancelada.");
    }
    await matriculasDAO.cancelar(id);
}
