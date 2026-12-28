import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Register from "./components/Register/Register";
import Auth from "./components/Auth/Auth";
import AddCar from "./components/addCar/addCar";
import ShowCards from "./components/showcard/showcard";
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/addcar" element={<AddCar />} />
          <Route path="/showcards" element={<ShowCards />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;