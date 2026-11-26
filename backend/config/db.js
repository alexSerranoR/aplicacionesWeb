// ==========================================================
// config/db.js - CONEXIÓN CON MARIADB
// ----------------------------------------------------------
// Creamos un "pool" de conexiones con el paquete mysql2
// (versión con promesas). El pool reutiliza las conexiones
// en lugar de abrir una nueva en cada petición.
//
// Los datos de conexión NO están en el código: se leen del
// archivo .env (paquete dotenv) a través de process.env.
// ==========================================================

import mysql from "mysql2/promise";
import dotenv from "dotenv";

// Carga las variables del archivo .env en process.env
dotenv.config({ quiet: true });

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: "utf8mb4",
    dateStrings: true   // las fechas llegan como texto "2026-11-03"
});

export default pool;
