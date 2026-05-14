import express from "express";

import loginProfesoresController from "../controller/loginProfesoresController.js";

const router = express.Router();

router.route("/").post(loginProfesoresController.login);

export default router;