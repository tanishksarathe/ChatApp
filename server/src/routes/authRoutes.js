import express from 'express';
import { LoginController, RegistrationController } from '../controllers/authControllers.js';

const router = express.Router();

router.post("/register", RegistrationController);
router.route("/login").post(LoginController);

export default router;