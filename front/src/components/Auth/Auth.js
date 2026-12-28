import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../features/authSlice";
import "./auth.css"
export default function Auth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async () => {
    const result = await dispatch(loginUser({ email, password })); 
    if (loginUser.fulfilled.match(result)) {                        
      navigate("/"); 
    }
  };

  return (
    <div className="main-f">
    <div className="form">
      <h1>Авторизация</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <label>Email: </label>
      <input type="email" placeholder="Почта" value={email} onChange={(e) => setEmail(e.target.value)} />
      
      <label>Password: </label>
      <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      
      <button disabled={loading} onClick={handleAuth} style={{ marginTop: '15px' }}>
        {loading ? "Загрузка...." : "Авторизироваться"}
      </button>
      <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
    </div>
    </div>
  );
}