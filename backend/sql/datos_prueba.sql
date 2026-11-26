-- ================================================================
-- datos_prueba.sql - DATOS DE PRUEBA (Sesión 5)
-- ----------------------------------------------------------------
-- El script oficial aw_practica.sql solo crea las tablas.
-- Este archivo añade docentes, aulas y cursos de ejemplo.
-- Importar en phpMyAdmin DESPUÉS de aw_practica.sql.
-- Los id_docente e id_aula de los cursos son los que MariaDB
-- asigna al insertar (1, 2, 3...) en una base recién creada.
-- ================================================================

USE aw_practica;
SET NAMES utf8mb4;   -- para que las tildes se guarden bien

-- Docentes (la foto es una ruta relativa a la carpeta del frontend)
INSERT INTO docentes (nombre, email, especialidad, telefono, foto) VALUES
('Laura Gómez',  'laura.gomez@centroformacion.es',  'Desarrollo web', '600111222', 'img/docentes/laura-gomez.svg'),
('Carlos Ruiz',  'carlos.ruiz@centroformacion.es',  'Programación',   '600333444', 'img/docentes/carlos-ruiz.svg'),
('Marta López',  'marta.lopez@centroformacion.es',  'Diseño gráfico', '600555666', 'img/docentes/marta-lopez.svg'),
('John Smith',   'john.smith@centroformacion.es',   'Idiomas',        '600777888', 'img/docentes/john-smith.svg');

-- Aulas
INSERT INTO aulas (nombre, edificio, planta, capacidad, equipamiento) VALUES
('Aula 1',      'A', '1', 20, 'Proyector y 20 ordenadores'),
('Aula 2',      'A', '2', 30, 'Proyector y pizarra digital'),
('Laboratorio', 'B', '0', 15, '15 ordenadores');

-- Cursos (id_docente e id_aula deben existir: claves foráneas)
INSERT INTO cursos (id_docente, id_aula, nombre, descripcion, fecha_inicio, fecha_fin, horario, plazas, imagen, estado) VALUES
(1, 1, 'Desarrollo web con HTML y CSS', 'Aprende a crear páginas web desde cero con HTML y CSS, incluido el diseño responsive.', '2026-11-03', '2026-12-19', 'Lunes y miércoles, de 17:00 a 19:00', 20, 'img/cursos/web.svg', 'activo'),
(2, 3, 'Introducción a JavaScript', 'Primeros pasos en la programación del navegador: variables, funciones, DOM y eventos.', '2026-11-10', '2026-12-22', 'Martes y jueves, de 18:00 a 20:00', 15, 'img/cursos/javascript.svg', 'activo'),
(3, 2, 'Diseño gráfico básico', 'Conceptos básicos de color, tipografía y composición.', '2026-11-05', '2026-12-17', 'Jueves, de 16:00 a 19:00', 18, 'img/cursos/diseno.svg', 'activo'),
(4, 2, 'Inglés B1', 'Mejora tu nivel de inglés para el día a día.', '2026-11-02', '2027-01-29', 'Lunes, miércoles y viernes, de 10:00 a 11:30', 25, 'img/cursos/ingles.svg', 'activo'),
(2, 1, 'Ofimática básica', 'Procesador de textos, hoja de cálculo y presentaciones.', '2026-02-16', '2026-03-27', 'Martes, de 17:00 a 19:00', 20, 'img/cursos/web.svg', 'inactivo');

-- Comprobación: curso, docente y aula con JOIN
-- SELECT c.nombre AS curso, d.nombre AS docente, a.nombre AS aula
-- FROM cursos AS c
-- JOIN docentes AS d ON d.id_docente = c.id_docente
-- JOIN aulas AS a ON a.id_aula = c.id_aula;
