import express from "express";

import logoutControllerProfesores from "../controller/logoutProfesoresController.js";

const router = express.Router();

router.route("/").post(logoutControllerProfesores.logout);

export default router;