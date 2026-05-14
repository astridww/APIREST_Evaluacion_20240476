import matriculaModel from "../models/matricula.js";

const matriculaController = {};

//SELECT
matriculaController.getMatricula = async (req, res) => {
    const matriculas = await matriculaModel.find();
    res.json(matriculas);
};

//INSERT
matriculaController.insertMatricula = async (req, res) => {
    //1 - solicitar los datos
    const { student_id, amount, paymentDate, method, status, referenceNumber } = req.body;

    //2 - lleno mi modelo con esos datos que acabo de pedir
    const newMatricula = new matriculaModel({
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber,
    });
    //3 - guardo todo en la base de datos
    await newMatricula.save();

    res.json({ message: "Matricula guardada." });
};

//ACTUALIZAR - UPDATE 
matriculaController.updateMatricula = async (req, res) => {
    //Solicito los datos
    const { student_id, amount, paymentDate, method, status, referenceNumber } = req.body;

    //Actualizo
    await matriculaModel.findByIdAndUpdate(
        req.params.id,
        {
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber,
        },
        { new: true },
    );

    res.json({message:"Matricula actualizada"});
};

//ELIMINAR - DELETE
matriculaController.deleteMatricula = async (req, res) => {
    await matriculaModel.findByIdAndDelete(req.params.id);
    res.json({message: "Matricula eliminada"});
};

export default matriculaController;
