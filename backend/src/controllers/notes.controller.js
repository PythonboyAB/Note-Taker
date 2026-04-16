import mongoose from "mongoose";
import notesModel from "../models/notes.model.js";

async function createNotes(req, res) {
  try {
    const { title, note } = req.body;

    if (!title || title.trim() == "") {
      return res.status(400).json({ message: "Title field is required" });
    }

    if (!note || note.trim() == "") {
      return res.status(400).json({ message: "Notes field is required" });
    }

    const result = await notesModel.create({ title, note });
    res.status(201).json({ message: "notes created successfully", result });
  } catch (error) {
    return res.status(500).json({ message: error });
  }
}

async function allNotes(req, res) {
  const result = await notesModel.find();
  return res.status(200).json({ message: "notes fetch successfully", result });
}

async function deleteNote(req, res) {
  try {
    const id = req.params.id;

    const isDelete = await notesModel.findByIdAndDelete(id);

    if (!isDelete) {
      return res.status(400).json({ message: "notes not found" });
    }
    return res.status(200).json({ message: "notes delete successfully" });
  } catch (error) {
    return res.status(500).json({ message: error });
  }
}

async function updateNote(req, res) {
  try {
    const id = req.params.id;
    const { title, note } = req.body;
    if (title.trim() == "" || note.trim() == "") {
      return res.status(400).json({ message: "fields are required" });
    }
    const updatedNote = await notesModel.findByIdAndUpdate(
      id,
      { title, note },
      { new: true },
    );
    return res
      .status(200)
      .json({ message: "note updated successfully", updatedNote });
  } catch (error) {}
  res.status(500).json({ message: error });
}

export { createNotes, allNotes, deleteNote, updateNote };
