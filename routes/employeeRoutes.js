import express from "express";
import employeeController from "../controllers/employeeController.js";

const router = express.Router();

router.post("/", employeeController.create);
router.get("/", employeeController.getAll);
router.get("/:id", employeeController.getById);
router.patch("/:id", employeeController.update);
router.delete("/:id", employeeController.delete);

export default router;
