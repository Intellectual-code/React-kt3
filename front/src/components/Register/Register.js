import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from "../features/authSlice";
import "./register.css";

export default function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.auth);

    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [avatar, setAvatar] = useState(null);

    const handleRegister = async (e) => {
        e.preventDefault();
        const result = await dispatch(
            registerUser({ firstname, lastname, email, password, avatar })
        );

        if (registerUser.fulfilled.match(result)) {
            navigate("/");
        }
    };

    return (
        <div className="register-page">
            <form className="register-card" onSubmit={handleRegister}>
                <h1>Регистрация</h1>

                {error && <p className="register-error">{error}</p>}

                <label>Имя</label>
                <input
                    placeholder="имя.."
                    value={firstname}
                    onChange={(e) => setFirstname(e.target.value)}
                />

                <label>Фамилия</label>
                <input
                    placeholder="фамилия.."
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                />

                <label>Email</label>
                <input
                    type="email"
                    placeholder="почта.."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Пароль</label>
                <input
                    type="password"
                    placeholder="пароль.."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <label>Аватар</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAvatar(e.target.files[0])}
                />

                <button className="register-btn" type="submit" disabled={loading}>
                    {loading ? "Регистрация..." : "Зарегистрироваться"}
                </button>

                <p className="register-switch">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </form>
        </div>
    );
}