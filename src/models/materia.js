import mongoose from "mongoose";

const materiaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  anio: {
    type: String, 
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const Materia = mongoose.model("materia", materiaSchema);

export default Materia;
