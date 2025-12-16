import { Router } from "express";
import { consultaCrearMateria, consultaObtenerMaterias } from "../controllers/materia.controllers";

const router = Router();

router.route("/crear-materia").post(consultaCrearMateria);
router.route("/materias").get(consultaObtenerMaterias);

export default router;