import { Router } from "express";
import { userController } from "./user.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "../../types";

const router = Router();
router.get("/:id", userController.getUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);
router.get("/", auth(UserRole.ADMIN , UserRole.Agent), userController.getUsers);
router.post("/", userController.createUser);

export const userRoute = router;
