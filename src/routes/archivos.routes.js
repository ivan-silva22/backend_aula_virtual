import { Router } from "express";
import { obtenerArchivos, ponerNotaArchivo, subirArchivoConEnlace, uploadMaterial } from "../controllers/archivo.controllers ";

const router = Router();

router.route("/cargar-material").post(uploadMaterial, subirArchivoConEnlace);
router.route("/archivos").get(obtenerArchivos);
router.put("/poner-nota/:id", ponerNotaArchivo);


export default router;