import profesoresModel from "../models/profesores.js";

const profesoresController = {};

//SELECT
profesoresController.getProfesores = async (req, res) => {
    try {
        const profesores = await profesoresModel.find();
        return res.status(200).json(profesores);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//DELETE
profesoresController.deleteProfesores = async (req, res) => {
    try {
        const deletedProfesores = await profesoresModel.findByIdAndDelete(
            req.params.id,
        );

        if (!deletedProfesores) {
            return res.status(404).json({ message: "Profesor no encontrado" })
        }

        return res.status(200).json({ message: "Profesor eliminado" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//UPDATE
profesoresController.updateProfesores = async (req, res) => {
    try {
        //Solicito los nuevos datos
        let {
            name,
            lastName,
            email,
            password,
            phone,
            hireDate,
            isActive,
            isVerified,
            loginAttempts,
            timeOut,
        } = req.body;

        //VALIDACIONES
        //sanitizar
        name = name?.trim();
        email = email?.trim();

        //Tamaño del nombre
        if (name.length < 3 || name.length > 15) {
            return res.status(400).json({ message: "Invalid name" });
        }

        //validar fecha
        if (birthdate > new Date() || birthdate < new Date("1900-01-01")) {
            return res.status(400).json({ message: "Invalid birthdate" });
        }

        //Actualizamos
        const updatedProfesores = await profesoresModel.findByIdAndUpdate(
            req.params.id,
            {
                name,
                lastName,
                email,
                password,
                phone,
                hireDate,
                isActive,
                isVerified,
                loginAttempts,
                timeOut,
            },
            { new: true },
        );

        if (!updatedProfesores) {
            return res.status(404).json({ message: "Profesor no encontrado" });
        }

        return res.status(200).json({ message: "Profesor actualizado" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default profesoresController;