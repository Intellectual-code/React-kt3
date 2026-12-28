import Car from "../models/Car.js";

export default new class CarController {
    async CreateCar(req, res) {
        try {
            const {
                brand, model, title, description,
                pricePerDay, quantity, transmission,
                fuelType, color, year, specs
            } = req.body;

            const newCar = await Car.create({
                brand, model, title, description,
                pricePerDay, quantity, transmission,
                fuelType, color, year, specs
            });

            res.status(201).json(newCar);
        } catch (err) {
            console.log("Ошибка при добавлении автомобиля: " + err);
            res.status(500).json({ message: "Ошибка при добавлении автомобиля" });
        }
    }

    async GetCars(req, res) {
        try {
            const cars = await Car.find();
            res.status(200).json(cars);
        } catch (err) {
            console.log("Ошибка при получении автомобилей: " + err);
            res.status(500).json({ message: "Ошибка при получении автомобилей" });
        }
    }

    async GetCar(req, res) {
        try {
            const { id } = req.params;
            const car = await Car.findById(id);

            if (!car) {
                return res.status(404).json({ message: "Автомобиль не найден" });
            }

            res.status(200).json(car);
        } catch (err) {
            console.log("Ошибка при получении автомобиля: " + err);
            res.status(500).json({ message: "Ошибка при получении автомобиля" });
        }
    }

    async DeleteCar(req, res) {
        try {
            const { id } = req.params;
            const car = await Car.findByIdAndDelete(id);

            if (!car) {
                return res.status(404).json({ message: "Автомобиль не найден" });
            }

            res.status(200).json(car);
        } catch (err) {
            console.log("Ошибка при удалении автомобиля: " + err);
            res.status(500).json({ message: "Ошибка при удалении автомобиля" });
        }
    }

    async UpdateCar(req, res) {
        try {
            const { id } = req.params;
            const {
                brand, model, title, description,
                pricePerDay, quantity, transmission,
                fuelType, color, year, specs
            } = req.body;

            const updateData = {};
            if (brand !== undefined) updateData.brand = brand;
            if (model !== undefined) updateData.model = model;
            if (title !== undefined) updateData.title = title;
            if (description !== undefined) updateData.description = description;
            if (pricePerDay !== undefined) updateData.pricePerDay = pricePerDay;
            if (quantity !== undefined) updateData.quantity = quantity;
            if (transmission !== undefined) updateData.transmission = transmission;
            if (fuelType !== undefined) updateData.fuelType = fuelType;
            if (color !== undefined) updateData.color = color;
            if (year !== undefined) updateData.year = year;
            if (specs !== undefined) updateData.specs = specs;

            const car = await Car.findByIdAndUpdate(id, updateData, { new: true });

            if (!car) {
                return res.status(404).json({ message: "Автомобиль не найден" });
            }

            res.status(200).json(car);
        } catch (err) {
            console.log("Ошибка при обновлении автомобиля: " + err);
            res.status(500).json({ message: "Ошибка при обновлении автомобиля" });
        }
    }
};