import express from 'express'
import authRoutes from './routes/authRoutes.js'

const app = express()

const PORT = process.env.PORT || 3010

//Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true}))


//Configuración de HBS

//Configuracion de Express-Fileupload

//Rutas
app.use('/', authRoutes)

app.listen(PORT, ()=>{
    console.log(`🚀 Server running on port http://localhost:${PORT}`)
})