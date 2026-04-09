import express from 'express'
import authRoutes from './routes/authRoutes.js'
import exphbs from 'express-handlebars'
import path from 'path'

const __dirname = path.resolve()
const app = express()

const PORT = process.env.PORT || 3010

//Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true}))


//Configuración de HBS
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));

app.engine(
  "hbs",
  exphbs.engine({
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "src/views/layouts"),
    extname: ".hbs",
  }),
);

//Configuracion de Express-Fileupload

//Rutas
app.use('/', authRoutes)

app.listen(PORT, ()=>{
    console.log(`🚀 Server running on port http://localhost:${PORT}`)
})