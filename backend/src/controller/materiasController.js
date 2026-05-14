import materiasModel from "../models/materias.js";

const materiasController = {};

//SELECT 
materiasController.getMaterias = async (req, res) => {
    const materias = await materiasModel.find();
    res.json(materias);
};

//INSERT
materiasController.insertMaterias = async (req, res) => {
    //Solicitar datos 1
    const { subjectName, teacher_id, isAvailable } = req.body;
    //2 - lleno mi modelo con esos datos que acabo de pedir
    const newMaterias = new materiasModel({
        subjectName,
        teacher_id,
        isAvailable,
    });
    //3 - guardo todo en la base
    await newMaterias.save();

    res.json({ message: "Materia guardada" });
};

//ACTUALIZAR - UPDATE
materiasController.updateMaterias = async (req, res) => {
    //solicito los datos
    const { subjectName, teacher_id, isAvailable } = req.body;

    //Actualizo
    await materiasModel.findByIdAndUpdate(
        req.params.id,
        {
            subjectName,
            teacher_id,
            isAvailable,
        },
        {new: true},
    );

    res.json({message: "Materia actualizada"});
};

//ELIMINAR - DELETE
materiasController.deleteMaterias = async (req, res) => {
    await materiasModel.findByIdAndDelete(req.params.id);
    res.json({message: "Materia eliminada"})
};

export default materiasController;