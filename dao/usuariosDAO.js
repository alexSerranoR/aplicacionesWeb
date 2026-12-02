import pool from "../config/db.js";

export async function buscarPorEmail(email) {
    const [filas] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    return filas[0];
}

export async function buscarPorId(id) {
    const sql = "SELECT id_usuario, nombre, email, rol, fecha_registro, activo FROM usuarios WHERE id_usuario = ?";
    const [filas] = await pool.query(sql, [id]);
    return filas[0];
}

export async function listar() {
    const sql = "SELECT id_usuario, nombre, email, rol, fecha_registro, activo FROM usuarios ORDER BY nombre";
    const [filas] = await pool.query(sql);
    return filas;
}

export async function crear(usuario) {
    const sql = "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, 'alumno')";
    const [resultado] = await pool.query(sql, [usuario.nombre, usuario.email, usuario.password]);
    return resultado.insertId;
}

export async function actualizar(id, usuario) {
    const sql = "UPDATE usuarios SET nombre = ?, rol = ?, activo = ? WHERE id_usuario = ?";
    await pool.query(sql, [usuario.nombre, usuario.rol, usuario.activo, id]);
}

export async function actualizarNombre(id, nombre) {
    await pool.query("UPDATE usuarios SET nombre = ? WHERE id_usuario = ?", [nombre, id]);
}

export async function actualizarPassword(id, password) {
    await pool.query("UPDATE usuarios SET password = ? WHERE id_usuario = ?", [password, id]);
}
