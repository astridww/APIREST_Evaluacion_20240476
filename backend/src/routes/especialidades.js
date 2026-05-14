import express from "express";
import {
    getEspecialidades,
    insertEspecialidades,
    deleteEspecialidades,
    updateEspecialidades,
} from "../controller/especialidadesController.js"

const router = express.Router();

router
    .route("/")
    .get(getEspecialidades)
    .post(insertEspecialidades);

router
    .route("/:id")
    .put(updateEspecialidades)
    .delete(deleteEspecialidades);

export default router;
