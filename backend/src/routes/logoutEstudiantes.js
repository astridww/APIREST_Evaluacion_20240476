import express from "express";

import logoutControllerEstudiantes from "../controller/logoutEstudiantesController.js";

const router = express.Router();

router.route("/").post(logoutControllerEstudiantes.logout);

export default router;