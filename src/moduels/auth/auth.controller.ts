import { Router } from "express";
import AuthentcationService from "./auth.service";
import { validateRequest } from "../../middleware/validation.middleware";
import * as validators from './auth.validation';

const router = Router();

router.post('/login', AuthentcationService.login);
router.post(
  "/signup",
  validateRequest(validators.signupSchema),
  AuthentcationService.signup
);
 
export default router;