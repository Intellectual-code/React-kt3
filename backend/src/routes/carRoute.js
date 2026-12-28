import { Router } from "express";
import CarController from "../controllers/CarController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const carRouter = Router();

carRouter.get("/getcars", CarController.GetCars);
carRouter.get("/getcar/:id", CarController.GetCar);

carRouter.post("/addcar", auth.authUser, admin.checkAdmin, CarController.CreateCar);
carRouter.delete("/deletecar/:id", CarController.DeleteCar);
carRouter.patch("/updatecar/:id", CarController.UpdateCar);

export default carRouter;