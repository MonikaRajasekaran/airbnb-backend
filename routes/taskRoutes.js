import express from "express";
import taskController from "../controllers/taskController.js";

const router = express.Router();

router.post("/", taskController.create);
router.get("/", taskController.get);

router.get("/recent", taskController.getRecent);
router.get("/search", taskController.search);

router.get("/:taskId", taskController.getById);
router.patch("/:taskId", taskController.update);
router.patch("/updatestatus/:taskId", taskController.updateStatus);
router.delete("/:taskId", taskController.delete);

export default router;
