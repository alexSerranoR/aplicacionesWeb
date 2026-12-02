import multer from "multer";
import { crearError } from "../utils/error.js";

const tiposImagen = ["image/png", "image/jpeg"];

export const subirImagen = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (tiposImagen.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(crearError(400, "Solo se admiten imágenes PNG o JPG."));
        }
    }
});

export const subirJson = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 1024 * 1024 }
});
