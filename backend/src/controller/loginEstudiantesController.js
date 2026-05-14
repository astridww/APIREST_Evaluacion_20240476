import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";

import estudiantesModel from "../models/estudiantes.js";
import { config } from "../../config.js";

//Array de funciones
const loginEstudiantesController = {};

loginEstudiantesController.login = async (req, res) => {
    try {
        //Solicitar los datos
        const { email, password } = req.body;
        //Verificar que existe el correo en la bd
        const userFound = await estudiantesModel.findOne({ email });

        if (!userFound) {
            return res.status(404).json({ message: "Estudiante no encontrado" });
        }

        //Verificar que no este bloqueado
        if (userFound.timeOut && userFound.timeOut > Date.now()) {
            return res.status(403).json({ message: "Cuenta bloqueada" });
        }

        //Validar la contraseña
        const isMatch = await bcrypt.compare(password, userFound.password);

        if (!isMatch) {
            //Si se equivoca en la contraseña vamos a sumarle 1 a los intentos fallidos
            userFound.loginAttempts = (userFound.loginAttempts || 0) + 1;

            //Bloquear la cuenta despues de 5 intentos fallidos
            if (userFound.loginAttempts >= 5) {
                userFound.timeOut = Date.now() + 15 * 60 * 1000;
                userFound.loginAttempts = 0;

                await userFound.save();

                return res.status(403).json({ message: "Cuenta bloqueada" });
            }

            await userFound.save();
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        //Si se escribe los datos bien, hay que borrar los intentos fallidos anteriores
        userFound.loginAttempts = 0;
        userFound.timeOut = null;
        await userFound.save();

        //Crear el token
        const token = jsonwebtoken.sign(
            //1 - que vamos a guardar
            { id: userFound._id, userType: "Estudiantes" },
            //#2 - secret key
            config.JWT.secret,
            //3 - cuando expira
            { expiresIn: "30d" },
        );

        //Guardamos el token en una cookie
        res.cookie("authCookie", token);

        //Listo!!
        return res.status(200).json({ message: "Login exitoso" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default loginEstudiantesController;