import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectMongoo } from "./config/db.config.js";
import globalApiRoute from "./app.js"

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
connectMongoo();

app.use("/api", globalApiRoute);

app.listen(process.env.PORT || 3000, () => {
  console.log(`http://localhost/${process.env.PORT || 3000}`);
});
