import jwt from "jsonwebtoken";
import "dotenv/config";

const authController = {
  login: (req, res) => {
    const { username, password } = req.body;

    //Validar que exista el usuario y la contraseña en la BBDD

    if (username === "admin" && password === "password") {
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
};


export default authController