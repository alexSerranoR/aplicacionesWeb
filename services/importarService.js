import * as docentesDAO from "../dao/docentesDAO.js";
import * as aulasDAO from "../dao/aulasDAO.js";
import * as cursosDAO from "../dao/cursosDAO.js";
import { comprobarDocenteYAula } from "./cursosService.js";
import { crearError } from "../utils/error.js";

const tablas = {
    docentes: {
        id: "id_docente",
        dao: docentesDAO,
        obligatorios: ["nombre", "email", "especialidad"],
        porDefecto: { telefono: null, foto: null, activo: 1 }
    },
    aulas: {
        id: "id_aula",
        dao: aulasDAO,
        obligatorios: ["nombre", "edificio", "capacidad"],
        porDefecto: { planta: null, equipamiento: null, estado: "activa" }
    },
    cursos: {
        id: "id_curso",
        dao: cursosDAO,
        obligatorios: ["id_docente", "id_aula", "nombre", "fecha_inicio", "fecha_fin", "plazas"],
        porDefecto: { descripcion: null, horario: null, imagen: null, estado: "activo" }
    }
};

function motivoError(error) {
    if (error.status) {
        return error.message;
    }
    if (error.code === "ER_DUP_ENTRY") {
        return "el correo ya existe.";
    }
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return "el docente o el aula no existen.";
    }
    return "hay algún valor no válido.";
}

export async function importar(tipo, archivo) {
    const tabla = tablas[tipo];
    if (!tabla) {
        throw crearError(400, "El tipo de datos no es válido.");
    }
    if (!archivo) {
        throw crearError(400, "Selecciona un fichero JSON.");
    }

    let datos;
    try {
        datos = JSON.parse(archivo.buffer.toString("utf8"));
    } catch (error) {
        throw crearError(400, "El fichero no contiene un JSON válido.");
    }
    if (!Array.isArray(datos)) {
        datos = datos[tipo];
    }
    if (!Array.isArray(datos)) {
        throw crearError(400, `El JSON debe tener una lista de ${tipo}.`);
    }

    const resumen = { insertados: 0, actualizados: 0, descartados: 0, errores: 0, mensajes: [] };

    for (let i = 0; i < datos.length; i++) {
        const id = datos[i][tabla.id];
        const existe = id ? await tabla.dao.buscarPorId(id) : null;
        const registro = { ...(existe || tabla.porDefecto), ...datos[i] };
        const faltan = tabla.obligatorios.filter((campo) => registro[campo] === undefined || registro[campo] === "");

        if (faltan.length > 0) {
            resumen.descartados++;
            resumen.mensajes.push(`Registro ${i + 1} descartado: falta ${faltan.join(", ")}.`);
            continue;
        }

        try {
            if (tipo === "cursos") {
                await comprobarDocenteYAula(registro);
            }
            if (existe) {
                await tabla.dao.actualizar(id, registro);
                resumen.actualizados++;
            } else {
                await tabla.dao.crear(registro);
                resumen.insertados++;
            }
        } catch (error) {
            resumen.errores++;
            resumen.mensajes.push(`Registro ${i + 1} con error: ${motivoError(error)}`);
        }
    }

    return resumen;
}
