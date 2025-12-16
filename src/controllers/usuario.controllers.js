import Usuario from '../models/usuario';
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';

export const consultaCrearUsuario = async (req, res) => {
  try {
    const { dni, password } = req.body;
    let buscarUsuarioDni = await Usuario.findOne({dni});
    if(buscarUsuarioDni){
      return res.status(400).json({
        mensaje: "El DNI ya se encuentra registrado"
      });
    }
    const nuevoUsuario = new Usuario(req.body);
    const salt = bcrypt.genSaltSync(10);
    nuevoUsuario.password = bcrypt.hashSync(password, salt);
    await nuevoUsuario.save();
    res.status(201).json({
      mensaje: "Usuario creado exitosamente",
      nombre: nuevoUsuario.nombre,
      apellido: nuevoUsuario.apellido,
      rol: nuevoUsuario.rol,
      _id: nuevoUsuario._id
    })
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al crear el usuario"
    })
  }
}

export const consultaObtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.status(200).json(usuarios);
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al obtener los usuarios"
    })
  }
}

export const consultaObtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    res.status(200).json(usuario);
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al obtener el usuario"
    })
  }
}

export const consultaEliminarUsuario = async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.status(200).json({
      mensaje: "El usuario se elimino correctamente"
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al eliminar el usuario"
    })
  }
}

export const consultaEditarUsuario = async (req, res) => {
  try {
    const datosActualizados = Object.assign({}, req.body);
    if (!req.body.password || req.body.password.trim() === "") {
      delete datosActualizados.password;
    } else {
      const salt = bcrypt.genSaltSync(10);
      datosActualizados.password = bcrypt.hashSync(req.body.password, salt);
    }
    await Usuario.findByIdAndUpdate(req.params.id, datosActualizados, { new: true });
    res.status(200).json({
      mensaje: "El usuario fue actualizado correctamente",
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al editar el usuario",
    });
  }
};

export const consultaLogin = async (req, res) => {
  try {
    const { dni, password } = req.body;
    let usuario = await Usuario.findOne({dni});
    if(!usuario){
      return res.status(404).json({
        mensaje: "Error, dni o contraseña incorrectos"
      })
    }
    const passwordValido = bcrypt.compareSync(password, usuario.password);
    if(!passwordValido){
      return res.status(404)({
        mensaje: "Error, dni o contraseña incorrectos"
      })
    }
    res.status(200).json({
      mensaje: "El usuario es correcto",
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      materias: usuario.materias,
      _id: usuario._id,
      rol: usuario.rol,
    })
  } catch (error) {
    console.log(error);
    res.status(404).json({
      mensaje: "Error al iniciar sesion"
    })
  }
}

// Configuración del transportador de Nodemailer (debes adaptarlo a tu servicio de correo)
const transporter = nodemailer.createTransport({
    service: 'gmail', // O el servicio que uses (Outlook, Mailgun, etc.)
    auth: {
        user: 'silvaivan280@gmail.com', // Email del administrador/sistema
        pass: 'etaijpefxpthnukw' 
    }
});

export const olvidoContrasena = async (req, res) => {
    const { email } = req.body;

    try {
        const usuario = await Usuario.findOne({ email });

        // Es crucial devolver un mensaje genérico por motivos de seguridad, 
        // para que no se sepa si el email existe o no.
        if (!usuario) {
            return res.status(200).json({ mensaje: "Proceso de recuperación iniciado." });
        }
        
        // --- Lógica para Notificar al Administrador ---
        
        const mailOptions = {
            from: 'Sistema de Aulas Virtuales <silvaivan280@gmail.com>',
            to: 'silvaivan280@gmail.com', // Email del administrador
            subject: 'ALERTA: Solicitud de Contraseña Olvidada',
            html: `
                <p>El usuario con el siguiente correo electrónico ha solicitado recuperar su contraseña:</p>
                <p><strong>Email:</strong> ${email}</p>
                <p>Por favor, contacta al usuario para verificar su identidad y proceder con el cambio.</p>
            `
        };

        // 2. Envío del correo
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            mensaje: "Solicitud enviada al administrador.",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error en el servidor al procesar la solicitud."
        });
    }
};

// Asegúrate de agregar la ruta en tu archivo de rutas (ej: router.js):
// 