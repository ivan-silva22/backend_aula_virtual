import mongoose, { Schema } from "mongoose";

const materiaSchema = new Schema({
  nombre: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 60
  },
  anio: {
    type: String,
    required: true,
  }
});

const usuarioSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 50,
      match: /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/
    },

    apellido: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 50,
      match: /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/,
    },

    dni: {
      type: String,
      required: true,
      unique: true,
      match: /^[0-9]{7,8}$/
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/ 
    },
    anio: {
      type: String,
      enum: ["1 Año", "2 Año", "3 Año"],
      default: null, 
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    materias: {
      type: [materiaSchema],
      default: []
    },

    rol: {
      type: String,
      required: true,
      enum: ["profesor", "alumno", "admin"], 
    },
  },
  {
    timestamps: true,
  }
);

const Usuario = mongoose.model("usuario", usuarioSchema);

export default Usuario;