import nodemailer from "nodemailer"; //enviar correos
import crypto from "crypto"; //generar codigos aleatorios
import jsonwebtoken from "jsonwebtoken"; //generar token
import bcryptjs from "bcryptjs"; //encriptar contraseña

import estudiantesModel from "../models/estudiantes.js";

import { config } from "../../config.js";

//Array de funciones
const registerEstudiantesController = {};

registerEstudiantesController.register = async (req, res) => {
    //#1 Solicitar los datos a registrar
    const {
        name,
        lastName,
        email,
        password,
        birthdate,
        speciality_id,
        carnet,
        phone,
        isVerified,
        loginAttempts,
        timeOut,
    } = req.body;

    try {
        //verificar si el estudiante ya existe
        const existEstudiante = await estudiantesModel.findOne({ email });
        if (existEstudiante) {
            return res.status(400).json({ message: "Estudiante ya existente" });
        }

        //encriptar la contraseña
        const passwordHash = await bcryptjs.hash(password, 10);

        /////////////////////////////////////////////////////////////////////
        //generamos un codigo aleatorio
        const verificationCode = crypto.randomBytes(3).toString("hex");

        //generamos un token para guardar el codigo aleatorio
        const tokenCode = jsonwebtoken.sign(
            //#1 - que vamos a guardar
            {
                verificationCode,
                name,
                lastName,
                email,
                password: passwordHash,
                birthdate,
                speciality_id,
                carnet,
                phone,
                isVerified,
                loginAttempts,
                timeOut,
            },
            //#2 - Secret key
            config.JWT.secret,
            //#3 - cuando se expira
            { expiresIn: "15m" },
        );

        res.cookie("verificationToken", tokenCode, { maxAge: 15 * 60 * 1000 });
        /////////////////////////////////////////////////////////////////////

        //Enviar ese codigo por correo
        //#1 transporter -> quien envia el correo
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        //#2 - mailOptions -> quien lo recibe
        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text:
                "Para verificar tu cuenta, utiliza este código" +
                verificationCode +
                "expira en 15 minutos",
        };

        //#3 - enviar correo
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error" + error);
                return res.status(500).json({ message: "error" });
            }
            res
                .status(200)
                .json({ message: "Estudiante registrado, verifique su email." });
        });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//VERIFICAR EL CODIGO QUE LE ACABAMOS DE ENVIAR
registerEstudiantesController.verifyCode = async (req, res) => {
    try {
        //#1 - solicitamos el codigo que escribieron en el frontend
        const { verificationCodeRequest } = req.body;

        //#2 - obtenemos el token de las cookies
        const token = req.cookies.verificationToken;

        //#3 - ver que codigo esta en el token
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        const {
            name,
            verificationCode: storedCode,
            lastName,
            email,
            passwordHash,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut,
        } = decoded;

        //  Paso final, comparar el codigo que el usuario escribe con el codigo que esta en el token
        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Codigo invalido" });
        }

        //Guardamos todo en la base de datos
        const newEstudiante = new estudiantesModel({
            name,
            lastName,
            email,
            password: passwordHash,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut,
        });

        //guardamos todo en la base de datos
        await newEstudiante.save();

        //si el codigo esta bien, entonces colocamos el campo "isVerified" en true
        const estudiantes = await estudiantesModel.findOne({ email });
        estudiantes.isVerified = true;
        await estudiantes.save();
        //
        res.clearCookie("verificationToken");

        res.json({ message: "Email verificado correctamente" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default registerEstudiantesController;