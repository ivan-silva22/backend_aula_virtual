import mongoose from "mongoose";

const archivoSchema = new mongoose.Schema(
  {
    tipo: {
      type: String,
      enum: ["alumno", "profesor"],
      required: true,
    },

    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },

    materia: {
      type: String,
      required: true,
    },

    archivos: [
      {
        titulo: { type: String, required: true },
        descripcion: { type: String, default: "" },
        nombreArchivo: { type: String, required: true },
        urlArchivo: { type: String, required: true },
        nota: { type: String, default: "" },
        comentario: { type: String, default: "" },
        fechaSubida: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const Archivo = mongoose.model("archivo", archivoSchema);

export default Archivo;
