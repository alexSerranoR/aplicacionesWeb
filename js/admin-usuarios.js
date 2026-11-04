// ==========================================================
// admin-usuarios.js - GESTIÓN DE USUARIOS (paginas/admin-usuarios.html)
// ----------------------------------------------------------
// Tabla de usuarios creada con el DOM, con buscador, filtro
// por estado y botón para activar o desactivar cada usuario.
// ==========================================================


// ---------- 1. ELEMENTOS DEL DOM ----------
const tabla = document.querySelector("#tabla-admin");
const contador = document.querySelector("#contador-admin");
const mensaje = document.querySelector("#mensaje-admin");
const formFiltros = document.querySelector("#form-filtros");
const inputBuscar = document.querySelector("#buscar-usuario");
const selectFiltro = document.querySelector("#filtro-estado");


// ---------- 2. PINTAR LA TABLA ----------
function pintarTabla() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const estado = selectFiltro.value;

    const filtrados = usuarios.filter((usuario) => {
        const nombreCompleto = `${usuario.nombre} ${usuario.apellidos}`.toLowerCase();
        const coincideTexto = nombreCompleto.includes(texto) || usuario.correo.includes(texto);
        const coincideEstado = estado === "todos" || usuario.estado === estado;
        return coincideTexto && coincideEstado;
    });

    tabla.textContent = "";

    filtrados.forEach((usuario) => {
        const fila = document.createElement("tr");
        crearCelda(fila, `${usuario.nombre} ${usuario.apellidos}`);
        crearCelda(fila, usuario.correo);
        crearCelda(fila, usuario.rol);
        crearCelda(fila, formatearFecha(usuario.alta));
        crearCelda(fila, usuario.estado);

        const acciones = crearCelda(fila, "");
        // Al administrador no se le puede desactivar
        if (usuario.rol === "Administrador") {
            acciones.textContent = "—";
        } else if (usuario.estado === "Activo") {
            acciones.appendChild(crearBotonAccion("Desactivar", "cambiar-estado", usuario.id, true));
        } else {
            acciones.appendChild(crearBotonAccion("Activar", "cambiar-estado", usuario.id, false));
        }

        tabla.appendChild(fila);
    });

    contador.textContent = `Mostrando ${filtrados.length} de ${usuarios.length} usuarios.`;
}


// ---------- 3. EVENTOS ----------
inputBuscar.addEventListener("input", pintarTabla);
selectFiltro.addEventListener("change", pintarTabla);
formFiltros.addEventListener("submit", (event) => {
    event.preventDefault();
});

// Delegación: un solo listener en el <tbody> para todos los botones
tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button[data-accion='cambiar-estado']");
    if (!boton) {
        return;
    }

    const usuario = buscarPorId(usuarios, Number(boton.dataset.id));

    // Cambiamos la propiedad "estado" del objeto
    if (usuario.estado === "Activo") {
        usuario.estado = "Inactivo";
    } else {
        usuario.estado = "Activo";
    }

    mostrarMensaje(mensaje, `${usuario.nombre} ${usuario.apellidos} ahora está ${usuario.estado.toLowerCase()}.`, "ok");
    pintarTabla();
});


// ---------- 4. AL CARGAR LA PÁGINA ----------
pintarTabla();
