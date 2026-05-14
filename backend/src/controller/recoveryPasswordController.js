import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer";

import { config } from "../../config.js";

import estudiantesModel from "../models/estudiantes.js";

const recoveryPasswordControllerEstudiante = {};

recoveryPasswordControllerEstudiante.requestCode = async (req, res) => {
    try {
        //Solicitamos los datos
        const { email } = req.body;

        //Validar si el correo esta en la bd
        const userFound = await estudiantesModel.findOne({ email });

        if (!userFound) {
            return res.json({ message: "Usuario no encontrado" })
        }

        //generar codigo aleatorio
        const code = crypto.randomBytes(3).toString("hex");

        //Guardar todo en un token
        const token = jsonwebtoken.sign(
            //1 - que vamos a guardar
            { email, code, userType: "Estudiantes", verified: false },
            //2 - secret key
            config.JWT.secret,
            //3 - cuando expira
            { expiresIn: "15m" },
        );

        res.cookie("recoveryCookie", token, { maxAge: 15 * 60 * 1000 });

        //enviar correo
        //1 - quien lo envia
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        //2 - quien lo recibe y como
        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Correo de recuperación",
            body: "Usa este código para recuperar tu cuenta",
            text: "Para recuperar tu cuenta utiliza este codigo" + code,
        };

        //3 - enviar correo
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error" + error);
                return res.status(500).json({ message: "Error al enviar el email" });
            }

            return res.statu(200).json({ message: "Email enviado" });
        });

        return res.statu(200).json({ message: "Si" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//VERIFICAR EL CODIGO
recoveryPasswordControllerEstudiante.verifyCode = async (req, res) => {
    try {
        //1-solicitar datos
        const { codeRequest } = req.body;

        //Obtenemos la informacion que esta dentro del token y accedo al token que esta en la cookie recoveryCookie
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        //Comparar lo que el usuario escribio con lo que esta en el token
        if (codeRequest !== decoded.code) {
            return res.status(400).json({ message: "Codigo Invalido" });
        }

        //Si lo escrine bien, vamos a coloarlo en el token que ya esta verificado
        const newToken = jsonwebtoken.sign(
            //1- que vamos a guardar
            { email: decoded.email, userType: "Estudiante", verified: true },
            //2 - secret key
            config.JWT.secret,
            { expiresIn: "15m" },
        );

        res.cookie("recoveryCookie", newToken, { maxAge: 15 * 60 * 1000 });

        return res.status(200).json({ message: "Codigo verificado correctamente" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

recoveryPasswordControllerEstudiante.newPassword = async (req, res) => {
    try {
        //1 - solicitar los datos
        const { newPassword, confirmNewPassword } = req.body;

        //comparar las contraseñas
        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({ message: "Las contraseñas no coinciden." });
        }

        //Vamos a compribar al token si ya esta verificado
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (!decoded - verified) {
            return res.status(400).json({ message: "Codigo no verificado" });
        }

        //Encriptamos la contraseña
        const passwordHash = await bcrypt.hash(newPassword, 10);

        await estudiantesModel.findOneAndUpdate(
            { email: decoded.email },
            { password: passwordHash },
            { new: true },
        );

        res.clearCookie("recoveryCookie");

        return res.statu(200).json({ message: "Contraseña actualizada" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default recoveryPasswordControllerEstudiante;