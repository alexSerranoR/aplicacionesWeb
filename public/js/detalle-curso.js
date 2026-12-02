const detalle = document.querySelector("#detalle");
const mensaje = document.querySelector("#mensaje");
const botonMatricular = document.querySelector("#boton-matricular");

const parametros = new URLSearchParams(location.search);
const idCurso = Number(parametros.get("id"));

function escribir(id, texto) {
    document.querySelector(id).textContent = texto;
}

function pintarDetalle(curso) {
    const libres = curso.plazas - curso.matriculados;
    document.title = `${curso.nombre} | Centro de Formación`;

    const imagen = document.querySelector("#detalle-imagen");
    imagen.src = `/${curso.imagen || "img/cursos/sin-imagen.png"}`;
    imagen.alt = `Imagen del curso ${curso.nombre}`;

    escribir("#detalle-nombre", curso.nombre);
    escribir("#detalle-descripcion", curso.descripcion);
    escribir("#detalle-docente", curso.docente);
    escribir("#detalle-aula", curso.aula);
    escribir("#detalle-fechas", `Del ${formatearFecha(curso.fecha_inicio)} al ${formatearFecha(curso.fecha_fin)}`);
    escribir("#detalle-horario", curso.horario || "Por determinar");
    escribir("#detalle-plazas", libres > 0 ? `${libres} de ${curso.plazas}` : "Completo");
    escribir("#detalle-estado", curso.estado === "activo" ? "Activo" : "Inactivo");

    botonMatricular.disabled = libres <= 0 || curso.estado !== "activo";
    detalle.classList.remove("oculto");
}

async function cargarCurso() {
    try {
        const curso = await pedirApi(`/api/cursos/${idCurso}`);
        pintarDetalle(curso);
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
}

botonMatricular.addEventListener("click", async () => {
    if (!confirm("¿Quieres matricularte en este curso?")) {
        return;
    }
    try {
        await pedirApi("/api/matriculas", "POST", { id_curso: idCurso });
        mostrarMensaje(mensaje, "Matrícula realizada. Puedes verla en Mis matrículas.", "ok");
        cargarCurso();
    } catch (error) {
        mostrarMensaje(mensaje, error.message, "error");
    }
});

cargarCurso();
