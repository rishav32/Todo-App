
import express from "express";
import {getAllUsers, getUserById, updateUserRole, deleteUser} from "../controllers/userController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { permitRoles } from "../middleware/rbacMiddleware.js";

const router = express.Router();


router.use(verifyToken);


router.get("/", permitRoles("admin"), getAllUsers);
router.get("/:id", permitRoles("admin"), getUserById);
router.put("/:id", permitRoles("admin"), updateUserRole);
router.delete("/:id", permitRoles("admin"), deleteUser);

export default router;

