/*import express from "express";
import {getTodo, createTodo, deleteTodo, updateTodo } from "../controllers/todoController.js";


const router = express.Router();

router.get("/",getTodo);
router.post("/", createTodo);
router.put("/id", updateTodo);
router.delete("/id", deleteTodo)

export default router;
*/
// routes/todoRoutes.js
import express from "express";
import {createTodo, getTodos, updateTodo, deleteTodo,} from "../controllers/todoController.js";

import { verifyToken } from "../middleware/authMiddleware.js"; //import middleware to verifytoken
import { permitRoles } from "../middleware/rbacMiddleware.js"; // import middleware check permitrole

const router = express.Router(); // ii define route seperately


router.use(verifyToken);  // it check all routes to verify token


router.post("/", permitRoles("admin","user"), createTodo);

router.get("/", permitRoles("admin",  "user"), getTodos);
router.put("/:id", permitRoles("admin", "user"), updateTodo);
router.delete("/:id", permitRoles("admin"), deleteTodo);

export default router;
