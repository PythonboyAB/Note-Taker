import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectDB from "./src/db/db.js";

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`port is running on server ${process.env.PORT}`);
});
