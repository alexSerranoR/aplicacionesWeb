// api
async function pedirApi(url, metodo = "GET", datos = null) {
    const opciones = { method: metodo };

    if (datos instanceof FormData) {
        opciones.body = datos;
    } else if (datos) {
        opciones.headers = { "Content-Type": "application/json" };
        opciones.body = JSON.stringify(datos);
    }

    let respuesta;
    try {
        respuesta = await fetch(url, opciones);
    } catch (error) {
        throw new Error("No se puede conectar con el servidor.");
    }

    const resultado = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(resultado.error || "Ha ocurrido un error.");
    }
    return resultado;
}

// sesión
async function cargarSesion() {
    const zona = document.querySelector("#zona-usuario");
    try {
        const usuario = await pedirApi("/api/auth/sesion");
        if (!usuario) {
            return;
        }

        zona.textContent = "";
        const saludo = document.createElement("span");
        saludo.classList.add("saludo");
        saludo.textContent = `Hola, ${usuario.nombre}`;
        zona.appendChild(saludo);

        if (usuario.rol === "admin") {
            document.querySelector("#menu-admin").classList.remove("oculto");
        }
    } catch (error) {
        console.log(error.message);
    }
}

// accesibilidad
function leerPreferencias() {
    const guardadas = localStorage.getItem("preferencias");
    const preferencias = { tema: "claro", tamano: "normal", contraste: false };
    if (guardadas) {
        try {
            const datos = JSON.parse(guardadas);
            preferencias.tema = datos.tema;
            preferencias.tamano = datos.tamano;
            preferencias.contraste = datos.contraste;
        } catch (error) {
            localStorage.removeItem("preferencias");
        }
    }
    return preferencias;
}

function aplicarPreferencias(preferencias) {
    const cuerpo = document.body;
    cuerpo.classList.remove("tema-oscuro", "fuente-grande", "fuente-muy-grande", "alto-contraste");

    if (preferencias.tema === "oscuro") {
        cuerpo.classList.add("tema-oscuro");
    }
    if (preferencias.tamano === "grande") {
        cuerpo.classList.add("fuente-grande");
    } else if (preferencias.tamano === "muy-grande") {
        cuerpo.classList.add("fuente-muy-grande");
    }
    if (preferencias.contraste) {
        cuerpo.classList.add("alto-contraste");
    }
}

// fechas
function formatearFecha(fecha) {
    const partes = fecha.substring(0, 10).split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// validaciones
function esCorreoValido(correo) {
    const arroba = correo.indexOf("@");
    const punto = correo.lastIndexOf(".");
    return arroba > 0 && punto > arroba + 1 && punto < correo.length - 1;
}

function esPasswordSegura(password) {
    return password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);
}

function marcarCampo(campo, tieneError) {
    if (tieneError) {
        campo.classList.add("campo-error");
        campo.setAttribute("aria-invalid", "true");
    } else {
        campo.classList.remove("campo-error");
        campo.removeAttribute("aria-invalid");
    }
}

function limpiarMarcas(formulario) {
    formulario.querySelectorAll(".campo-error").forEach((campo) => {
        marcarCampo(campo, false);
    });
}

// mensajes
function mostrarMensaje(caja, textos, tipo) {
    caja.textContent = "";

    if (Array.isArray(textos)) {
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

    caja.classList.remove("oculto", "mensaje-ok", "mensaje-error");
    caja.classList.add("mensaje", tipo === "ok" ? "mensaje-ok" : "mensaje-error");
}

function ocultarMensaje(caja) {
    caja.textContent = "";
    caja.classList.add("oculto");
}

// tablas
function crearCelda(fila, texto) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    fila.appendChild(celda);
    return celda;
}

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

function filaVacia(tabla, columnas, texto) {
    const fila = document.createElement("tr");
    const celda = crearCelda(fila, texto);
    celda.colSpan = columnas;
    tabla.appendChild(fila);
}

function rellenarSelect(select, lista, valorDe, textoDe) {
    select.textContent = "";
    lista.forEach((elemento) => {
        const opcion = document.createElement("option");
        opcion.value = valorDe(elemento);
        opcion.textContent = textoDe(elemento);
        select.appendChild(opcion);
    });
}

function crearDato(etiqueta, valor) {
    const parrafo = document.createElement("p");
    const negrita = document.createElement("strong");
    negrita.textContent = `${etiqueta}: `;
    parrafo.append(negrita, valor);
    return parrafo;
}

// inicio
aplicarPreferencias(leerPreferencias());
cargarSesion();
