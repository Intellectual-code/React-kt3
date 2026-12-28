import express from "express";
import path from "path";
import carRouter from "./src/routes/carRoute.js";
import userRouter from "./src/routes/userRoute.js";
import connect from "./src/config/db.js";
import cors from "cors";
import { fileURLToPath } from "url";
import fileUpload from "express-fileupload";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(cors());
connect();
app.use("/api/car", carRouter);
app.use("/api/user", userRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log("Сервер успешно запущен:", `http://localhost:${PORT}`);
});