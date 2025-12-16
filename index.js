import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import './src/database/dbConnetion.js';
import usuarioRouter from "./src/routes/usuarios.routes.js";
import materiaRouter from "./src/routes/materias.routes.js";
import mensajeRouter from "./src/routes/mensajes.routes.js";
import archivosRouter from "./src/routes/archivos.routes.js";

dotenv.config();

const app = express();

app.set('PORT', process.env.PORT || 4000); 

app.listen(app.get('PORT'), () => {
    console.log(`Servidor corriendo en el puerto ${app.get('PORT')}`)
})

app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(cors());
app.use(morgan('dev'));

const __dirname = path.resolve();

app.use(express.static(path.join(__dirname,'/public')))

app.use('/uploads/materiales', express.static(path.join(__dirname, 'uploads', 'materiales')));

app.use('/api/auth', usuarioRouter);
app.use('/api/mat', materiaRouter);
app.use('/api/chat', mensajeRouter);
app.use("/api/file", archivosRouter);