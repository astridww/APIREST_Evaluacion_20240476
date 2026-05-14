import express from "express";
import materiasController from "../controller/materiasController.js";

const router = express.Router();

router.route("/")
.get(materiasController.getMaterias)
.post(materiasController.insertMaterias);

router.route("/:id")
.put(materiasController.updateMaterias)
.delete(materiasController.deleteMaterias);

export default router;