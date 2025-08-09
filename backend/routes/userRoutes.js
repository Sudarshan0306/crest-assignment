import express   from "express";
import { getAllUsers, getUser, updateUser, deleteUser } from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(verifyToken);
router.get("/", requireRole("admin"), getAllUsers);
router.post("/", requireRole("admin"), updateUser);

router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id",requireRole("admin"), deleteUser);

export default router;
