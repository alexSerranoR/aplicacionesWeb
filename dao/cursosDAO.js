import pool from "../config/db.js";

const consultaCursos = `SELECT c.*, d.nombre AS docente, a.nombre AS aula, a.capacidad,
        (SELECT COUNT(*) FROM matriculas AS m
         WHERE m.id_curso = c.id_curso AND m.estado = 'activa') AS matriculados
    FROM cursos AS c
    JOIN docentes AS d ON d.id_docente = c.id_docente
    JOIN aulas AS a ON a.id_aula = c.id_aula`;

export async function listar() {
    const [filas] = await pool.query(`${consultaCursos} ORDER BY c.nombre`);
    return filas;
}

export async function buscarPorId(id) {
    const [filas] = await pool.query(`${consultaCursos} WHERE c.id_curso = ?`, [id]);
    return filas[0];
}

export async function crear(curso) {
    const sql = `INSERT INTO cursos (id_curso, id_docente, id_aula, nombre, descripcion, fecha_inicio,
        fecha_fin, horario, plazas, imagen, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const [resultado] = await pool.query(sql, [curso.id_curso ?? null, curso.id_docente, curso.id_aula,
        curso.nombre, curso.descripcion, curso.fecha_inicio, curso.fecha_fin, curso.horario,
        curso.plazas, curso.imagen, curso.estado]);
    return resultado.insertId;
}

export async function actualizar(id, curso) {
    const sql = `UPDATE cursos SET id_docente = ?, id_aula = ?, nombre = ?, descripcion = ?, fecha_inicio = ?,
        fecha_fin = ?, horario = ?, plazas = ?, imagen = ?, estado = ? WHERE id_curso = ?`;
    await pool.query(sql, [curso.id_docente, curso.id_aula, curso.nombre, curso.descripcion,
        curso.fecha_inicio, curso.fecha_fin, curso.horario, curso.plazas, curso.imagen, curso.estado, id]);
}

export async function eliminar(id) {
    await pool.query("DELETE FROM cursos WHERE id_curso = ?", [id]);
}

export async function contarMatriculas(id) {
    const [filas] = await pool.query("SELECT COUNT(*) AS total FROM matriculas WHERE id_curso = ?", [id]);
    return filas[0].total;
}
