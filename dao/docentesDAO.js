import pool from "../config/db.js";

export async function listar() {
    const sql = `SELECT d.*, COUNT(c.id_curso) AS num_cursos
        FROM docentes AS d
        LEFT JOIN cursos AS c ON c.id_docente = d.id_docente
        GROUP BY d.id_docente
        ORDER BY d.nombre`;
    const [filas] = await pool.query(sql);
    return filas;
}

export async function buscarPorId(id) {
    const [filas] = await pool.query("SELECT * FROM docentes WHERE id_docente = ?", [id]);
    return filas[0];
}

export async function crear(docente) {
    const sql = `INSERT INTO docentes (id_docente, nombre, email, especialidad, telefono, foto, activo)
        VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const [resultado] = await pool.query(sql, [docente.id_docente ?? null, docente.nombre, docente.email,
        docente.especialidad, docente.telefono, docente.foto, docente.activo]);
    return resultado.insertId;
}

export async function actualizar(id, docente) {
    const sql = `UPDATE docentes SET nombre = ?, email = ?, especialidad = ?, telefono = ?, foto = ?, activo = ?
        WHERE id_docente = ?`;
    await pool.query(sql, [docente.nombre, docente.email, docente.especialidad,
        docente.telefono, docente.foto, docente.activo, id]);
}

export async function eliminar(id) {
    await pool.query("DELETE FROM docentes WHERE id_docente = ?", [id]);
}

export async function contarCursos(id) {
    const [filas] = await pool.query("SELECT COUNT(*) AS total FROM cursos WHERE id_docente = ?", [id]);
    return filas[0].total;
}
