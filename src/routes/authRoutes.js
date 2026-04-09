import express from "express"
import authController from "../controllers/authController.js" 
import verificarToken from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/login', authController.login)

router.get('/perfil', verificarToken,  authController.perfilUser)


export default router