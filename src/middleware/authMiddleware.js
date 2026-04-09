import jwt from 'jsonwebtoken'
import 'dotenv/config'

const verificarToken = (req, res, next)=>{
    const token = req.headers['authorization'] || req.query.token ||req.cookies.token

    if(!token){
        return res.status(401).json({
            message: "Token no proporcionado"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = decoded.data
        console.log("token verificado", req.user)
        next()
    } catch (error) {
         return res.status(401).json({ message: 'Token inválido ó expirado' });
    }
}

export default verificarToken