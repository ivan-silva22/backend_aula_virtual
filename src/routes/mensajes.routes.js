import { Router } from "express";
import { consultaEnviarMensaje, consultaObtenerMensajes } from "../controllers/mensaje.controllers";

const router = Router();

router.route("/enviar-mensaje").post(consultaEnviarMensaje);
router.route("/mensajes").get(consultaObtenerMensajes)

export default router;