import Mensaje from "../models/mensaje";

export const consultaEnviarMensaje = async (req, res) => {
    try {
        const enviarMensaje = new Mensaje(req.body);
        const nuevoMensaje = await enviarMensaje.save();
        res.status(201).json(nuevoMensaje);
    } catch (error) {
        console.log(error);
        res.status(404).json({
            mensaje: "Error al enviar el mensaje"
        })
    }
}

export const consultaObtenerMensajes = async (req, res) => {
    try {
        const mensajes = await Mensaje.find();
        res.status(200).json(mensajes);
    } catch (error) {
        console.log(error);
        res.status(404).json({
            mensaje: "Error al obtener los mensajes"
        })
    }
}

