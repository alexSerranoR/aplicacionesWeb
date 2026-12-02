import pool from "../config/db.js";

export async function listarTodas() {
    const sql = `SELECT m.*, u.nombre AS alumno, u.email, c.nombre AS curso
        FROM matriculas AS m
        JOIN usuarios AS u ON u.id_usuario = m.id_usuario
        JOIN cursos AS c ON c.id_curso = m.id_curso
        ORDER BY m.fecha_matricula DESC`;
    const [filas] = await pool.query(sql);
    return filas;
}

export async function listarPorUsuario(idUsuario) {
    const sql = `SELECT m.*, c.nombre AS curso, c.fecha_inicio, c.fecha_fin, c.horario
        FROM matriculas AS m
        JOIN cursos AS c ON c.id_curso = m.id_curso
        WHERE m.id_usuario = ?
        ORDER BY m.fecha_matricula DESC`;
    const [filas] = await pool.query(sql, [idUsuario]);
    return filas;
}

export async function buscarPorId(id) {
    const [filas] = await pool.query("SELECT * FROM matriculas WHERE id_matricula = ?", [id]);
    return filas[0];
}

export async function bloquearCurso(conexion, idCurso) {
    const sql = "SELECT plazas, estado FROM cursos WHERE id_curso = ? FOR UPDATE";
    const [filas] = await conexion.query(sql, [idCurso]);
    return filas[0];
}

export async function contarActivas(conexion, idCurso) {
    const sql = "SELECT COUNT(*) AS total FROM matriculas WHERE id_curso = ? AND estado = 'activa'";
    const [filas] = await conexion.query(sql, [idCurso]);
    return filas[0].total;
}

export async function buscarPorUsuarioYCurso(conexion, idUsuario, idCurso) {
    const sql = "SELECT * FROM matriculas WHERE id_usuario = ? AND id_curso = ?";
    const [filas] = await conexion.query(sql, [idUsuario, idCurso]);
    return filas[0];
}

export async function crear(conexion, idUsuario, idCurso) {
    const sql = "INSERT INTO matriculas (id_usuario, id_curso) VALUES (?, ?)";
    await conexion.query(sql, [idUsuario, idCurso]);
}

export async function reactivar(conexion, id) {
    const sql = "UPDATE matriculas SET estado = 'activa', fecha_matricula = NOW() WHERE id_matricula = ?";
    await conexion.query(sql, [id]);
}

export async function cancelar(id) {
    await pool.query("UPDATE matriculas SET estado = 'cancelada' WHERE id_matricula = ?", [id]);
}
