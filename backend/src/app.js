import express from "express";
import router from "./routes/createNotes.route.js";

const app = express();
app.use(express.json());

app.use("/api/note", router);

export default app;
