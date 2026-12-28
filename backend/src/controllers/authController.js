import { log } from "console";
import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";
import dotenv from "dotenv";
dotenv.config();
export default new (class UserController {
  async register(req, res) {
    try {
      const { firstname, lastname, email, password, avatar, role  } = req.body;
      if (!firstname || !lastname || !email || !password) {
        return res.status(400).json({ message: "Заполните все поля" });
      }

      const condidate = await User.findOne({ email });
      if (condidate) {
        return res.status(400).json({ message: "Email занят" });
      }

      const hashPassword = await passwordService.hashPassword(password);

      const roleUser = email === process.env.ADMIN_USER ? "admin" : "user"
      const user = await User.create({
        firstname,
        lastname,
        email,
        password: hashPassword,
        avatar,
        role: roleUser,
      });
      const token = tokenService.generateToken(user._id);
      res.status(200).json({
        token,
        user: {
          firstname: user.firstname,
          lastname: user.lastname,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json("Ошибка при регистрации: " + err);
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email и пароль обязательны" });
      }

      const user = await User.findOne({ email }).select("+password");

      if (!user) {
        return res.status(400).json({ message: "Неверные данные" });
      }
      const ok = await passwordService.comparePassword(password, user.password);

      if (!ok) {
        return res.status(400).json({ message: "Неверные данные" });
      }

      const token = tokenService.generateToken(user._id);

      res.json({
        token,
        user: {
          firstname: user.firstname,
          lastname: user.lastname,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при авторизации: " + err });
    }
  }

  async getMe(req, res) {
    try {
      const userId = req.user._id || req.user.id;

      if (!userId) {
        return res.status(401).json({ message: "Пользователь не авторизован" });
      }

      const user = await User.findById(userId).select("-password");

      if (!user) {
        return res.status(404).json({ message: "Пользователь не найден" });
      }

      res.json({
        id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
      });
    } catch (err) {
      res
        .status(500)
        .json({
          message: "Ошибка сервера при получении профиля: " + err.message,
        });
    }
  }
  async updateUser(req,res){
    try {
        const {firstname , lastname , email , password , avatar , role} = req.body
        const { id } = req.params
        const user = await User.findByIdAndUpdate(id , {firstname , lastname , email , password , avatar , role})
        res.json(user)
    } catch (error) {
        res.send("ошибка при обновлении юзера")
    }
}
async deleteUser(req,res){
  try {
      const { id } = req.params
      
      const user = await User.findByIdAndDelete(id)
      res.json(user)
  } catch (error) {
      res.send("ошибка при удалении юзера")
  }
}
})();
