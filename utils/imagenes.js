import path from "node:path";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { crearError } from "./error.js";

const carpetaImg = fileURLToPath(new URL("../public/img", import.meta.url));

function esImagenReal(buffer) {
    const esPng = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const esJpg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    return esPng || esJpg;
}

export async function guardarImagen(archivo, carpeta) {
    if (!esImagenReal(archivo.buffer)) {
        throw crearError(400, "El archivo no es una imagen PNG o JPG válida.");
    }
    const extension = archivo.mimetype === "image/png" ? "png" : "jpg";
    const nombre = `${Date.now()}.${extension}`;
    await writeFile(path.join(carpetaImg, carpeta, nombre), archivo.buffer);
    return `img/${carpeta}/${nombre}`;
}
