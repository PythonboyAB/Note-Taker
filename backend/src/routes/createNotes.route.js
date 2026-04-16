import express from "express";
import {
  createNotes,
  allNotes,
  deleteNote,
  updateNote,
} from "../controllers/notes.controller.js";

const router = express.Router();

router.post("/create", createNotes);
router.get("/fetch", allNotes);
router.delete("/:id", deleteNote);
router.put("/:id", updateNote);
export default router;
