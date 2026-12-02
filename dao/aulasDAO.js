import pool from "../config/db.js";

export async function listar() {
    const sql = `SELECT a.*, COUNT(c.id_curso) AS num_cursos
        FROM aulas AS a
        LEFT JOIN cursos AS c ON c.id_aula = a.id_aula
        GROUP BY a.id_aula
        ORDER BY a.nombre`;
    const [filas] = await pool.query(sql);
    return filas;
}

export async function buscarPorId(id) {
    const [filas] = await pool.query("SELECT * FROM aulas WHERE id_aula = ?", [id]);
    return filas[0];
}

export async function crear(aula) {
    const sql = `INSERT INTO aulas (id_aula, nombre, edificio, planta, capacidad, equipamiento, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const [resultado] = await pool.query(sql, [aula.id_aula ?? null, aula.nombre, aula.edificio,
        aula.planta, aula.capacidad, aula.equipamiento, aula.estado]);
    return resultado.insertId;
}

export async function actualizar(id, aula) {
    const sql = `UPDATE aulas SET nombre = ?, edificio = ?, planta = ?, capacidad = ?, equipamiento = ?, estado = ?
        WHERE id_aula = ?`;
    await pool.query(sql, [aula.nombre, aula.edificio, aula.planta, aula.capacidad,
        aula.equipamiento, aula.estado, id]);
}

export async function eliminar(id) {
    await pool.query("DELETE FROM aulas WHERE id_aula = ?", [id]);
}

export async function contarCursos(id) {
    const [filas] = await pool.query("SELECT COUNT(*) AS total FROM cursos WHERE id_aula = ?", [id]);
    return filas[0].total;
}

export async function maximoPlazas(id) {
    const [filas] = await pool.query("SELECT MAX(plazas) AS maximo FROM cursos WHERE id_aula = ?", [id]);
    return filas[0].maximo;
}
