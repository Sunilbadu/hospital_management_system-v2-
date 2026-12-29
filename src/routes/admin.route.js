import { Router } from "express";
import { registerAdmin } from "../controllers/admin.controller.js";
const router = Router()

router.route("/register").post(registerAdmin)
// router.route("/login").post(loginAdmin)
export default router
