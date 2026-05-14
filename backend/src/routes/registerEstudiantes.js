import express from "express";
import registerEstudiantesController from "../controller/registerEstudiantesController.js";

const router = express.Router();

router.route("/").post(registerEstudiantesController.register);

router.route("/verifyCodeEmail").post(registerEstudiantesController.verifyCode);

export default router;