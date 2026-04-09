import jwt from "jsonwebtoken";
import "dotenv/config";

const authController = {
  login: (req, res) => {
    const { username, password } = req.body;

    //Validar que exista el usuario y la contraseña en la BBDD

    if (username === "dalila" && password === "password") {
      const userParaElToken = {
        id: 1,
        email: "admin@gmail.com",
        role: "admin",
      };

      const token = jwt.sign({ data: username }, process.env.JWT_SECRET_KEY, {
        expiresIn: "1h",
      });
      res.json({ message: "Credenciales Válidas", token: token });
    } else {
      res.status(401).json({
        message: "Credenciales inválidas",
      });
    }
  },
  perfilUser: (req, res) => {
    //Aqui se puede acceder a la información del usuario desde req.user
    const userInfo = req.user; // esto seria la decoficación del token
    res.json({ message: "perfil de usuario", user: userInfo });
  },
};

export default authController;
