import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import limiter from "./src/middlewares/limiter.js";
import especialidadesRoutes from "./src/routes/especialidades.js";
import estudiantesRoutes from "./src/routes/estudiantes.js";
import loginEstudiantesRoutes from "./src/routes/loginEstudiantes.js";
import profesoresRoutes from "./src/routes/profesores.js";
import loginProfesoresRoutes from "./src/routes/loginProfesores.js";
import logoutProfesoresRoutes from "./src/routes/logoutProfesores.js";
import logoutEstudiantesRoutes from "./src/routes/logoutEstudiantes.js";
import materiasRoutes from "./src/routes/materias.js";
import matriculasRoutes from "./src/routes/matriculas.js";
import recoveryPasswordEstudiantesRoutes from "./src/routes/recoveryPasswordEstudiantes.js";
import recoveryPasswordProfesoresRoutes from "./src/routes/recoveryPasswordProfesores.js";
import registerEstudiantesRoutes from "./src/routes/registerEstudiantes.js";
import registerProfesoresRoutes from "./src/routes/registerProfesores.js";

//Ejecutar express
const app = express();

app.use(limiter);
app.use (cors(
    ["http://localhost:5173" , "http://localhost:5174"],
    {
        credentials: true,
    }
));

app.use(cookieParser());

app.use(express.json());

//Creamos los endPoints
app.use("/api/Especialidades", especialidadesRoutes);
app.use("/api/Estudiantes", estudiantesRoutes);
app.use("/api/loginEstudiantes", loginEstudiantesRoutes);
app.use("/api/Profesores", profesoresRoutes);
app.use("/api/loginProfesores", loginProfesoresRoutes);
app.use("/api/logoutProfesores", logoutProfesoresRoutes);
app.use("/api/logoutEstudiantes", logoutEstudiantesRoutes);
app.use("/api/materias", materiasRoutes);
app.use("/api/matriculas", matriculasRoutes);
app.use("/api/recoveryPasswordEstudiantes", recoveryPasswordEstudiantesRoutes);
app.use("/api/recoveryPasswordProfesores", recoveryPasswordProfesoresRoutes);
app.use("/api/registerEstudiantes", registerEstudiantesRoutes);
app.use("/api/registerProfesores", registerProfesoresRoutes);




export default app;