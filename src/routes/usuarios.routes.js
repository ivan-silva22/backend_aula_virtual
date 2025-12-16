import { Router } from "express";
import { consultaCrearUsuario, consultaObtenerUsuarios, consultaObtenerUsuarioPorId, consultaEliminarUsuario, consultaEditarUsuario, consultaLogin, olvidoContrasena } from "../controllers/usuario.controllers"; 

const router = Router();

router.route("/usuarios").get(consultaObtenerUsuarios);
router.route("/usuario/:id").get(consultaObtenerUsuarioPorId).delete(consultaEliminarUsuario).put(consultaEditarUsuario);
router.route("/registro").post(consultaCrearUsuario);
router.route("/login").post(consultaLogin);
router.route('/recuperar-contrasena').post(olvidoContrasena);

export default router;
