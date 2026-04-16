import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    required: true,
  },
});

const notesModel = mongoose.model("note", notesSchema);

export default notesModel;
