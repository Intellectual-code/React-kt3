import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addCar } from "../features/carSlice";
import "./addCar.css";

export default function AddCar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.cars);

    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [pricePerDay, setPricePerDay] = useState("");
    const [quantity, setQuantity] = useState("");
    const [transmission, setTransmission] = useState("automatic");
    const [fuelType, setFuelType] = useState("petrol");
    const [color, setColor] = useState("");
    const [year, setYear] = useState("");
    const [specs, setSpecs] = useState("");

    const handleCreate = async (e) => {
        e.preventDefault();
        const result = await dispatch(
            addCar({
                brand, model, title, description,
                pricePerDay, quantity, transmission,
                fuelType, color, year, specs,
            })
        );
        if (addCar.fulfilled.match(result)) {
            navigate("/");
        }
    };

    return (
        <div className="car-page">
            <form className="car-card-form" onSubmit={handleCreate}>
                <h1>Добавить автомобиль</h1>
                {error && <p className="car-error">{error}</p>}

                <label>Бренд</label>
                <input placeholder="BMW.." value={brand} onChange={(e) => setBrand(e.target.value)} />

                <label>Модель</label>
                <input placeholder="X5.." value={model} onChange={(e) => setModel(e.target.value)} />

                <label>Заголовок</label>
                <input placeholder="Премиальный внедорожник.." value={title} onChange={(e) => setTitle(e.target.value)} />

                <label>Описание</label>
                <input placeholder="Описание.." value={description} onChange={(e) => setDescription(e.target.value)} />

                <label>Цена за день</label>
                <input type="number" placeholder="5000" value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} />

                <label>Количество</label>
                <input type="number" placeholder="3" value={quantity} onChange={(e) => setQuantity(e.target.value)} />

                <label>Коробка передач</label>
                <select value={transmission} onChange={(e) => setTransmission(e.target.value)}>
                    <option value="automatic">Автомат</option>
                    <option value="manual">Механика</option>
                </select>

                <label>Топливо</label>
                <select value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
                    <option value="petrol">Бензин</option>
                    <option value="diesel">Дизель</option>
                    <option value="electric">Электро</option>
                    <option value="hybrid">Гибрид</option>
                </select>

                <label>Цвет</label>
                <input placeholder="Чёрный" value={color} onChange={(e) => setColor(e.target.value)} />

                <label>Год выпуска</label>
                <input type="number" placeholder="2023" value={year} onChange={(e) => setYear(e.target.value)} />

                <label>Характеристики</label>
                <input placeholder="5 мест, 2.0 л" value={specs} onChange={(e) => setSpecs(e.target.value)} />

                <button className="car-btn" type="submit" disabled={loading}>
                    {loading ? "Добавление..." : "Добавить"}
                </button>
            </form>
        </div>
    );
}