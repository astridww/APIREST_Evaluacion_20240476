import estudiantesModel from "../models/estudiantes.js";

const estudiantesController = {};

//SELECT
estudiantesController.getEstudiantes = async (req, res) => {
    try {
        const estudiantes = await estudiantesModel.find();
        return res.status(200).json(estudiantes);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//DELETE
estudiantesController.deleteEstudiantes = async (req, res) => {
    try {
        const deletedEstudiantes = await estudiantesModel.findByIdAndDelete(
            req.params.id,
        );

        if (!deletedEstudiantes) {
            return res.status(404).json({ message: "Estudiante no encontrado" })
        }

        return res.status(200).json({ message: "Estudiante eliminado" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//UPDATE
estudiantesController.updateEstudiantes = async (req, res) => {
    try {
        //Solicito los nuevos datos
        let {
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
        const updatedEstudiante = await estudiantesModel.findByIdAndUpdate(
            req.params.id,
            {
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
            },
            { new: true },
        );

        if (!updatedEstudiante) {
            return res.status(404).json({ message: "Estudiante no encontrado" });
        }

        return res.status(200).json({ message: "Estudiante actualizado" });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default estudiantesController;