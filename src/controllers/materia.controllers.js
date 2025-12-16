import Materia from "../models/materia.js";

export const consultaCrearMateria = async (req, res) => {
    try {
        const nuevaMateria = new Materia(req.body);
        await nuevaMateria.save();
        res.status(201).json({
            mensaje: "La materia fue creada correctamente"
        })
    } catch (error) {
        console.log(error);
        res.status(404).json({
            mensaje: "Error al crear la materia"
        })
    }
}

export const consultaObtenerMaterias = async (req, res) => {
    try {
        const materias = await Materia.find();
        res.status(200).json(materias);
    } catch (error) {
        console.log(error);
        res.status(404).json({
            mensaje: "Error al obtener las materias"
        })
    }
}