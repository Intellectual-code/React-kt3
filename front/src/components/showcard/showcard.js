import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { deleteCar, fetchCars } from "../features/carSlice";
import "./showcard.css";
export default function ShowCards() {
    const dispatch = useDispatch();
    const { cars, loading, error } = useSelector((state) => state.cars);

    useEffect(() => {
        if (cars.length === 0 && !loading) {
            dispatch(fetchCars());
        }
    }, [cars, loading, dispatch]);

    const handleDelete = async (id) => {
        if (!window.confirm("Удалить автомобиль?")) {
            return;
        }
        const result = await dispatch(deleteCar(id));
        if (!deleteCar.fulfilled.match(result)) {
            alert(result.payload || "Ошибка удаления");
        }
    };

    if (loading) {
        return <p>Загрузка автомобилей...</p>;
    }

    if (error) {
        return <p>Ошибка: {error}</p>;
    }

    return (
        <div className="cars-page">
            <h1 className="cars-title">Наши автомобили</h1>

            <div className="cars-grid">
                {cars.map((car) => (
                    <div className="car-card" key={car._id}>
                        <div className="car-card-head">
                            <h2>{car.title || "Без названия"}</h2>
                            <span className="car-brand">
                                {car.brand} {car.model}
                            </span>
                        </div>

                        <p className="car-desc">{car.description || "Описание отсутствует"}</p>

                        <ul className="car-meta">
                            <li><span>Цена за день:</span> <b>{car.pricePerDay} ₽</b></li>
                            <li><span>Количество:</span> <b>{car.quantity}</b></li>
                            <li><span>Коробка:</span> <b>{car.transmission}</b></li>
                            <li><span>Топливо:</span> <b>{car.fuelType}</b></li>
                            <li><span>Цвет:</span> <b>{car.color}</b></li>
                            <li><span>Год:</span> <b>{car.year}</b></li>
                            {car.specs && (
                                <li><span>Характеристики:</span> <b>{car.specs}</b></li>
                            )}
                        </ul>

                        <button
                            className="car-delete-btn"
                            onClick={() => handleDelete(car._id)}
                        >
                            Удалить
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}