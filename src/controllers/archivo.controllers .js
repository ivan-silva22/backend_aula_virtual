import Archivo from "../models/archivo";
import multer from 'multer';
import path from 'path';
import fs from 'fs';

export const obtenerArchivos = async (req, res) => {
  try {
    const archivos = await Archivo.find();
    res.status(200).json(archivos);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener archivos", error });
  }
};

// **************************************************
// 🛑 CONFIGURACIÓN DE MULTER
// **************************************************

// Función para obtener la ruta absoluta de la carpeta de subidas
const getUploadDir = () => {
    // Esto asume que estás en la carpeta raíz del backend
    const uploadDir = path.join(path.resolve(), 'uploads', 'materiales');
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }
    return uploadDir;
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, getUploadDir()); 
    },
    filename: (req, file, cb) => {
        // Generar un nombre único: usuarioID-timestamp.extension
        const extension = path.extname(file.originalname);
        cb(null, `${req.body.usuarioId}-${Date.now()}${extension}`);
    }
});

// Middleware de Multer (se exporta para usar en las rutas)
export const uploadMaterial = multer({ 
    storage: storage 
}).single('archivo'); 


// **************************************************
// 🛑 NUEVO CONTROLADOR DE SUBIDA
// **************************************************
export const subirArchivoConEnlace = async (req, res) => {
    // req.file contiene la información del archivo subido por Multer
    if (!req.file) {
        return res.status(400).json({ msg: "No se encontró el archivo subido." });
    }

    try {
        // Datos de texto vienen en req.body
        const { tipo, usuarioId, materia, titulo, descripcion } = req.body;
        const nombreArchivoUnico = req.file.filename;

        // 🛑 Generar el enlace de descarga (depende de la configuración estática de Express)
        const downloadUrl = `/uploads/materiales/${nombreArchivoUnico}`; 
        
        // Estructura del subdocumento
        const nuevoArchivoSubido = {
            titulo: titulo,
            nombreArchivo: nombreArchivoUnico, 
            urlArchivo: downloadUrl, 
            descripcion: descripcion,
            nota: "",
            comentario: "",
        };

        // Buscar y actualizar/crear registro en la base de datos
        let registro = await Archivo.findOne({ usuarioId, materia });

        if (!registro) {
            registro = new Archivo({
                tipo,
                usuarioId,
                materia,
                archivos: [nuevoArchivoSubido],
            });
        } else {
            registro.archivos.push(nuevoArchivoSubido);
        }

        await registro.save();

        // Respuesta exitosa con la URL de descarga
        res.status(201).json({ 
            msg: "Material subido y enlace generado correctamente", 
            registro, 
            downloadUrl: downloadUrl // La clave que el frontend necesita
        });

    } catch (error) {
        console.error("Error al procesar la subida:", error);
        // Limpiar: Si la DB falla, eliminamos el archivo subido
        if (req.file) {
            fs.unlinkSync(req.file.path); 
        }
        res.status(500).json({ msg: "Error en el servidor al guardar el registro." });
    }
};



export const actualizarRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    const cuerpo = req.body;

    const actualizado = await Archivo.findByIdAndUpdate(id, cuerpo, { new: true });

    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar", error });
  }
};

export const ponerNotaArchivo = async (req, res) => {
  try {
    const { id } = req.params; // ID del registro (Mongo)
    const { nombreArchivo, nota, comentario } = req.body;

    if (!nombreArchivo || !nota) {
      return res.status(400).json({ msg: "Faltan datos obligatorios" });
    }

    // Buscar registro por ID
    const registro = await Archivo.findById(id);

    if (!registro) {
      return res.status(404).json({ msg: "Registro no encontrado" });
    }

    // Buscar archivo específico dentro del array
    const archivo = registro.archivos.find(a => a.nombreArchivo === nombreArchivo);

    if (!archivo) {
      return res.status(404).json({ msg: "No existe ese archivo en este registro" });
    }

    // Actualizar datos
    archivo.nota = nota;
    archivo.comentario = comentario || "";

    await registro.save();

    return res.status(200).json({
      msg: "Nota asignada correctamente",
      registro
    });

  } catch (error) {
    res.status(500).json({ msg: "Error al asignar nota", error });
  }
};

