// ==========================================================
// datos.js - DATOS DE LA APLICACIÓN
// ----------------------------------------------------------
// Toda la información del centro está guardada en ARRAYS de
// OBJETOS. Cada objeto representa un elemento (un curso, un
// docente...) y sus propiedades son sus datos.
//
// Las páginas NO tienen los datos escritos en el HTML: el
// JavaScript de cada página lee estos arrays y crea el HTML
// con el DOM.
//
// Importante: los datos están en memoria. Si recargamos la
// página vuelven a su estado inicial. Guardarlos de forma
// permanente será tarea del servidor (siguientes microhitos).
// ==========================================================


// ---------- DOCENTES ----------
const docentes = [
    {
        id: 1,
        nombre: "Laura",
        apellidos: "Gómez",
        especialidad: "Desarrollo web",
        correo: "laura.gomez@centroformacion.es",
        telefono: "600111222",
        foto: "laura-gomez.svg",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Carlos",
        apellidos: "Ruiz",
        especialidad: "Programación",
        correo: "carlos.ruiz@centroformacion.es",
        telefono: "600333444",
        foto: "carlos-ruiz.svg",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Marta",
        apellidos: "López",
        especialidad: "Diseño gráfico",
        correo: "marta.lopez@centroformacion.es",
        telefono: "600555666",
        foto: "marta-lopez.svg",
        estado: "Activo"
    },
    {
        id: 4,
        nombre: "John",
        apellidos: "Smith",
        especialidad: "Idiomas",
        correo: "john.smith@centroformacion.es",
        telefono: "600777888",
        foto: "john-smith.svg",
        estado: "Activo"
    }
];


// ---------- AULAS ----------
const aulas = [
    {
        id: 1,
        nombre: "Aula 1",
        edificio: "A",
        planta: 1,
        capacidad: 20,
        equipamiento: "Proyector y 20 ordenadores",
        estado: "Disponible"
    },
    {
        id: 2,
        nombre: "Aula 2",
        edificio: "A",
        planta: 2,
        capacidad: 30,
        equipamiento: "Proyector y pizarra digital",
        estado: "Disponible"
    },
    {
        id: 3,
        nombre: "Laboratorio",
        edificio: "B",
        planta: 0,
        capacidad: 15,
        equipamiento: "15 ordenadores",
        estado: "En mantenimiento"
    }
];


// ---------- CURSOS ----------
// docenteId y aulaId guardan el "id" del docente y del aula.
// Así relacionamos un curso con su docente y su aula.
// "plazas" son las plazas LIBRES que quedan.
const cursos = [
    {
        id: 1,
        nombre: "Desarrollo web con HTML y CSS",
        descripcion: "Aprende a crear páginas web desde cero con HTML y CSS, incluido el diseño responsive.",
        docenteId: 1,
        aulaId: 1,
        inicio: "2026-11-03",
        fin: "2026-12-19",
        horario: "Lunes y miércoles, de 17:00 a 19:00",
        plazas: 20,
        imagen: "web.svg",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Introducción a JavaScript",
        descripcion: "Primeros pasos en la programación del navegador: variables, funciones, DOM y eventos.",
        docenteId: 2,
        aulaId: 3,
        inicio: "2026-11-10",
        fin: "2026-12-22",
        horario: "Martes y jueves, de 18:00 a 20:00",
        plazas: 15,
        imagen: "javascript.svg",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Diseño gráfico básico",
        descripcion: "Conceptos básicos de color, tipografía y composición.",
        docenteId: 3,
        aulaId: 2,
        inicio: "2026-11-05",
        fin: "2026-12-17",
        horario: "Jueves, de 16:00 a 19:00",
        plazas: 18,
        imagen: "diseno.svg",
        estado: "Activo"
    },
    {
        id: 4,
        nombre: "Inglés B1",
        descripcion: "Mejora tu nivel de inglés para el día a día.",
        docenteId: 4,
        aulaId: 2,
        inicio: "2026-11-02",
        fin: "2027-01-29",
        horario: "Lunes, miércoles y viernes, de 10:00 a 11:30",
        plazas: 1,
        imagen: "ingles.svg",
        estado: "Activo"
    },
    // Cursos ya terminados (solo aparecen en el historial de matrículas)
    {
        id: 5,
        nombre: "Ofimática básica",
        descripcion: "Procesador de textos, hoja de cálculo y presentaciones.",
        docenteId: 2,
        aulaId: 1,
        inicio: "2026-02-16",
        fin: "2026-03-27",
        horario: "Martes, de 17:00 a 19:00",
        plazas: 0,
        imagen: "web.svg",
        estado: "Inactivo"
    },
    {
        id: 6,
        nombre: "Inglés A2",
        descripcion: "Inglés de nivel básico.",
        docenteId: 4,
        aulaId: 2,
        inicio: "2026-01-12",
        fin: "2026-03-20",
        horario: "Lunes y miércoles, de 10:00 a 11:30",
        plazas: 0,
        imagen: "ingles.svg",
        estado: "Inactivo"
    }
];


// ---------- USUARIOS ----------
// (Las contraseñas están en claro solo porque es un ejemplo:
//  en una aplicación real se comprueban en el servidor).
const usuarios = [
    {
        id: 1,
        nombre: "Alumno",
        apellidos: "De Ejemplo",
        correo: "alumno@correo.com",
        contrasena: "alumno123",
        telefono: "",
        rol: "Alumno",
        alta: "2026-09-15",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Ana",
        apellidos: "Martín",
        correo: "ana.martin@correo.com",
        contrasena: "ana12345",
        telefono: "611222333",
        rol: "Alumno",
        alta: "2026-10-01",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Pedro",
        apellidos: "Sanz",
        correo: "pedro.sanz@correo.com",
        contrasena: "pedro123",
        telefono: "",
        rol: "Alumno",
        alta: "2026-10-05",
        estado: "Inactivo"
    },
    {
        id: 4,
        nombre: "Admin",
        apellidos: "",
        correo: "admin@centroformacion.es",
        contrasena: "admin123",
        telefono: "",
        rol: "Administrador",
        alta: "2026-09-01",
        estado: "Activo"
    }
];


// ---------- MATRÍCULAS ----------
// Cada matrícula une un usuario (usuarioId) con un curso (cursoId).
const matriculas = [
    { id: 1, usuarioId: 1, cursoId: 1, fecha: "2026-10-20", estado: "Activa" },
    { id: 2, usuarioId: 1, cursoId: 5, fecha: "2026-02-15", estado: "Finalizada" },
    { id: 3, usuarioId: 1, cursoId: 6, fecha: "2026-01-10", estado: "Cancelada" },
    { id: 4, usuarioId: 2, cursoId: 1, fecha: "2026-10-20", estado: "Activa" },
    { id: 5, usuarioId: 2, cursoId: 4, fecha: "2026-10-22", estado: "Activa" },
    { id: 6, usuarioId: 3, cursoId: 4, fecha: "2026-10-12", estado: "Cancelada" }
];


// Usuario que tiene la sesión iniciada (el alumno de ejemplo).
// Cuando haya servidor, este dato vendrá del inicio de sesión.
const ID_USUARIO_ACTUAL = 1;
