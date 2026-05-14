import express from "express";
import recoveryPasswordEstudiantesController from "../controller/recoveryPasswordController.js";

const router = express.Router();

router.route("/requestCode").post(recoveryPasswordEstudiantesController.requestCode);

router.route("/verifyCode").post(recoveryPasswordEstudiantesController.verifyCode);

router.route("/newPassword").post(recoveryPasswordEstudiantesController.newPassword);

export default router;