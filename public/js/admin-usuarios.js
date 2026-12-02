const tabla = document.querySelector("#tabla");
const contador = document.querySelector("#contador");
const mensaje = document.querySelector("#mensaje");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar");
const selectFiltro = document.querySelector("#filtro-estado");
const seccionEditar = document.querySelector("#seccion-editar");
const formulario = document.querySelector("#formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonCancelar = document.querySelector("#boton-cancelar");

const inputNombre = document.querySelector("#usu-nombre");
const inputEmail = document.querySelector("#usu-email");
const selectRol = document.querySelector("#usu-rol");
const selectActivo = document.querySelector("#usu-activo");

let usuarios = [];
let idEditando = null;

function pintarTabla() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const filtro = selectFiltro.value;

    const filtrados = usuarios.filter((usuario) => {
        const coincideTexto = usuario.nombre.toLowerCase().includes(texto) || usuario.email.toLowerCase().includes(texto);
        let coincideEstado = true;
        if (filtro === "activos") {
            coincideEstado = usuario.activo === 1;
        } else if (filtro === "inactivos") {
            coincideEstado = usuario.activo === 0;
        }
        return coincideTexto && coincideEstado;
    });

    tabla.textContent = "";
    filtrados.forEach((usuario) => {
        const fila = document.createElement("tr");
        if (usuario.id_usuario === idEditando) {
            fila.classList.add("editando");
        }
        crearCelda(fila, usuario.nombre);
        crearCelda(fila, usuario.email);
        crearCelda(fila, usuario.rol === "admin" ? "Administrador" : "Alumno");
        crearCelda(fila, formatearFecha(usuario.fecha_registro));
        crearCelda(fila, usuario.activo ? "Activo" : "Inactivo");
        const acciones = crearCelda(fila, "");
        acciones.append(
            crearBotonAccion("Editar", "editar", usuario.id_usuario, false),
            " ",
            crearBotonAccion(usuario.activo ? "Desactivar" : "Activar", "estado", usuario.id_usuario, usuario.activo === 1)
        );
        tabla.appendChild(fila);
    });
    contador.textContent = `Mostrando ${filtrados.length} de ${usuarios.length} usuarios.`;
}

async function cargarUsuarios() {
    try {
        usuarios = await pedirApi("/api/usuarios");
        pintarTabla();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

async function guardarUsuario(id, datos) {
    try {
        const respuesta = await pedirApi(`/api/usuarios/${id}`, "PUT", datos);
        mostrarMensaje(mensaje, respuesta.mensaje, "ok");
        cerrarEdicion();
        cargarUsuarios();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

function abrirEdicion(usuario) {
    idEditando = usuario.id_usuario;
    inputNombre.value = usuario.nombre;
    inputEmail.value = usuario.email;
    selectRol.value = usuario.rol;
    selectActivo.value = usuario.activo ? "true" : "false";
    tituloFormulario.textContent = `Editar usuario: ${usuario.nombre}`;
    seccionEditar.classList.remove("oculto");
    inputNombre.focus();
}

function cerrarEdicion() {
    idEditando = null;
    limpiarMarcas(formulario);
    seccionEditar.classList.add("oculto");
}

tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (!boton) {
        return;
    }
    const id = Number(boton.dataset.id);
    const usuario = usuarios.find((u) => u.id_usuario === id);

    if (boton.dataset.accion === "editar") {
        abrirEdicion(usuario);
        pintarTabla();
    }

    if (boton.dataset.accion === "estado") {
        const accion = usuario.activo ? "desactivar" : "activar";
        if (!confirm(`¿Quieres ${accion} a ${usuario.nombre}?`)) {
            return;
        }
        guardarUsuario(id, { nombre: usuario.nombre, rol: usuario.rol, activo: !usuario.activo });
    }
});

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarMarcas(formulario);

    if (inputNombre.value.trim() === "") {
        marcarCampo(inputNombre, true);
        mostrarMensaje(mensaje, "El nombre es obligatorio.", "error");
        return;
    }
    if (!confirm("¿Guardar los cambios del usuario?")) {
        return;
    }
    guardarUsuario(idEditando, {
        nombre: inputNombre.value.trim(),
        rol: selectRol.value,
        activo: selectActivo.value === "true"
    });
});

botonCancelar.addEventListener("click", () => {
    cerrarEdicion();
    pintarTabla();
});

inputBuscar.addEventListener("input", pintarTabla);
selectFiltro.addEventListener("change", pintarTabla);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

cargarUsuarios();
