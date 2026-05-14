import especialidadesModel from "../models/especialidades.js";

//SELECT
export const getEspecialidades = async (req, res) => {
    const especialidades = await especialidadesModel.find()
    res.json(especialidades)
}

//INSERT
export const insertEspecialidades = async (req, res) => {
    const { specialtyName, isAvailable } = req.body;
    const newEspecialidad = new especialidadesModel({ specialtyName, isAvailable})
    
    await newEspecialidad.save()
    res.json({message: "Especialidad guardada"})
}

//UPDATE
export const updateEspecialidades = async (req, res) => {
    const { specialtyName, isAvailable } = req.body;
    await especialidadesModel.findByIdAndUpdate(req.params.id, {
        specialtyName, isAvailable
    }, {new: true})

    res.json({message: "Especialidad actualizada."})
}

//DELETE
export const deleteEspecialidades = async (req, res) => {
    await especialidadesModel.findByIdAndDelete(req.params.id);
    res.json({message: "Especialidad eliminada"});
};