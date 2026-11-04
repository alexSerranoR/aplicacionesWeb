// ==========================================================
// main.js - FUNCIONES COMUNES A TODAS LAS PÁGINAS
// ----------------------------------------------------------
// Se carga después de datos.js y antes del JavaScript propio
// de cada página. Aquí ponemos las funciones que se repiten
// en varias páginas para no copiarlas.
// ==========================================================

const NOMBRE_APP = "Centro de formación";
console.log(`${NOMBRE_APP}: JavaScript cargado correctamente.`);


// ---------- 1. BUSCAR DATOS EN LOS ARRAYS ----------

// Devuelve el elemento de una lista que tiene ese id (o undefined)
function buscarPorId(lista, id) {
    return lista.find((elemento) => elemento.id === id);
}

// Calcula el id para un elemento nuevo: el mayor id + 1
function siguienteId(lista) {
    let mayor = 0;
    lista.forEach((elemento) => {
        if (elemento.id > mayor) {
            mayor = elemento.id;
        }
    });
    return mayor + 1;
}

// Nombre completo de un docente a partir de su id
function nombreDocente(id) {
    const docente = buscarPorId(docentes, id);
    if (!docente) {
        return "Sin docente";
    }
    return `${docente.nombre} ${docente.apellidos}`;
}

// Nombre de un aula a partir de su id
function nombreAula(id) {
    const aula = buscarPorId(aulas, id);
    if (!aula) {
        return "Sin aula";
    }
    return aula.nombre;
}

// Nombre de un curso a partir de su id
function nombreCurso(id) {
    const curso = buscarPorId(cursos, id);
    if (!curso) {
        return "Curso eliminado";
    }
    return curso.nombre;
}

// Nombre completo de un usuario a partir de su id
function nombreUsuario(id) {
    const usuario = buscarPorId(usuarios, id);
    if (!usuario) {
        return "Usuario eliminado";
    }
    return `${usuario.nombre} ${usuario.apellidos}`;
}


// ---------- 2. FECHAS ----------

// Convierte "2026-11-03" en "03/11/2026"
function formatearFecha(fecha) {
    const partes = fecha.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Devuelve la fecha de hoy con el formato "2026-11-03"
function fechaHoy() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
}


// ---------- 3. VALIDACIONES SENCILLAS ----------

// Un correo es válido si tiene una "@" y después un "."
function esCorreoValido(correo) {
    const posicionArroba = correo.indexOf("@");
    const posicionPunto = correo.lastIndexOf(".");
    return posicionArroba > 0 && posicionPunto > posicionArroba + 1 && posicionPunto < correo.length - 1;
}

// Un teléfono es válido si está vacío (es opcional) o tiene 9 números
function esTelefonoValido(telefono) {
    if (telefono === "") {
        return true;
    }
    return telefono.length === 9 && !isNaN(Number(telefono));
}


// Marca (o desmarca) un campo del formulario en rojo con la clase "campo-error"
function marcarCampo(campo, tieneError) {
    if (tieneError) {
        campo.classList.add("campo-error");
    } else {
        campo.classList.remove("campo-error");
    }
}

// Quita todas las marcas rojas de un formulario
function limpiarMarcas(formulario) {
    formulario.querySelectorAll(".campo-error").forEach((campo) => {
        campo.classList.remove("campo-error");
    });
}


// ---------- 4. MENSAJES EN PANTALLA ----------

// Muestra un mensaje dentro de la caja indicada.
//  - caja: elemento del DOM donde se escribe el mensaje
//  - textos: un texto o un array de textos (por ejemplo, la lista de errores)
//  - tipo: "ok" (verde) o "error" (rojo)
function mostrarMensaje(caja, textos, tipo) {
    // Vaciamos lo que hubiera antes
    caja.textContent = "";

    if (Array.isArray(textos)) {
        // Varios textos: creamos una lista <ul> con un <li> por texto
        const lista = document.createElement("ul");
        textos.forEach((texto) => {
            const item = document.createElement("li");
            item.textContent = texto;
            lista.appendChild(item);
        });
        caja.appendChild(lista);
    } else {
        caja.textContent = textos;
    }

    // Cambiamos las clases CSS para darle el color correcto y mostrarlo
    caja.classList.remove("oculto", "mensaje-ok", "mensaje-error");
    caja.classList.add("mensaje", tipo === "ok" ? "mensaje-ok" : "mensaje-error");
}

// Oculta la caja de mensajes
function ocultarMensaje(caja) {
    caja.textContent = "";
    caja.classList.add("oculto");
}


// ---------- 5. AYUDAS PARA CREAR TABLAS ----------

// Crea una celda <td> con un texto y la añade a la fila
function crearCelda(fila, texto) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    fila.appendChild(celda);
    return celda;
}

// Crea un botón pequeño para las tablas.
// En data-accion y data-id guardamos qué hace y sobre qué elemento,
// para saberlo después en el evento click (delegación de eventos).
function crearBotonAccion(texto, accion, id, esPeligroso) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = texto;
    boton.classList.add("boton-pequeno");
    if (esPeligroso) {
        boton.classList.add("boton-peligro");
    }
    boton.dataset.accion = accion;
    boton.dataset.id = id;
    return boton;
}

// Rellena un <select> con las opciones de una lista.
//  - textoDe: función que dice qué texto mostrar de cada elemento
function rellenarSelect(select, lista, textoDe) {
    select.textContent = "";
    lista.forEach((elemento) => {
        const opcion = document.createElement("option");
        opcion.value = elemento.id;
        opcion.textContent = textoDe(elemento);
        select.appendChild(opcion);
    });
}


// ---------- 6. MATRÍCULAS (se usa en varias páginas) ----------

// Matricula a un usuario en un curso.
// Devuelve un texto con el error, o "" si todo ha ido bien.
function matricular(usuarioId, cursoId) {
    const curso = buscarPorId(cursos, cursoId);
    const usuario = buscarPorId(usuarios, usuarioId);

    if (!curso || !usuario) {
        return "El curso o el alumno no existen.";
    }
    if (usuario.estado !== "Activo") {
        return "El usuario está desactivado y no puede matricularse.";
    }
    if (curso.estado !== "Activo") {
        return "El curso no está activo.";
    }
    if (curso.plazas <= 0) {
        return `No quedan plazas libres en "${curso.nombre}".`;
    }

    // Comprobamos que no tenga ya una matrícula activa en ese curso
    const repetida = matriculas.find((m) => m.usuarioId === usuarioId && m.cursoId === cursoId && m.estado === "Activa");
    if (repetida) {
        return `Ya hay una matrícula activa en "${curso.nombre}".`;
    }

    // Todo correcto: añadimos la matrícula al array y restamos una plaza
    matriculas.push({
        id: siguienteId(matriculas),
        usuarioId: usuarioId,
        cursoId: cursoId,
        fecha: fechaHoy(),
        estado: "Activa"
    });
    curso.plazas = curso.plazas - 1;
    return "";
}

// Cancela una matrícula y devuelve la plaza al curso
function cancelarMatricula(matriculaId) {
    const matricula = buscarPorId(matriculas, matriculaId);
    if (!matricula || matricula.estado !== "Activa") {
        return;
    }
    matricula.estado = "Cancelada";

    const curso = buscarPorId(cursos, matricula.cursoId);
    if (curso) {
        curso.plazas = curso.plazas + 1;
    }
}
