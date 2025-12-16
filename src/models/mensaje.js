import mongoose from "mongoose";

const mensajeSchema = new mongoose.Schema({
  emisorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  receptorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  contenido: {
    type: String,
    required: true,
    trim: true
  },
  fechaEnvio: {
    type: Date,
    default: Date.now
  },
  grupo: {
    type: String,
    default: null
  },
  nombreEmisor: { 
    type: String,
    default: "" 
  }
}, { timestamps: true });

const Mensaje = mongoose.model("mensaje", mensajeSchema);

export default Mensaje;
