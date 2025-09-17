//Importar dependencias 
const connection = require("./database/connection");
const express = require ("express");
const cors = require("cors");

//Conexion a la base de datos 
connection();

//Crear el servidor 

const app = express();
const port = 3977;

//Configurar el cors

app.use(cors());

// Convetir los datos del body  a objetos 
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// cargar rutas 
const projectRoutes = require("./routes/project");
app.use('/api/project',projectRoutes);
// crear edPoints de prueba 
app.get("/", (req, res) => {
    console.log("La ruta raiz se ha llamado!!");
    return res.status(200).json([
        {
            curso: "Master en Js",
            url: "https://www.youtube.com/watch?v=BANZEITN3nw",
            profesor: "Isa Marcial"
        },

         {
            curso: "Master en Nodejs",
            url: "https://www.youtube.com/watch?v=BANZEITN3nw",
            profesor: "Gabriel Lozano"
        },

    ]);
});

app.get("/pruebas", (req, res) => {

    console.log("Se ha ejecutado mi endpoint de prueba");
    return res.status(200).send(`
        <section>
            
            <h1>Hola mundo</h1>
            <h2>con el profe Victor</h2>
            <p>Bienvenidos a la API</p>
        </section>
        
        `);
});
// poner el servidor a escuchar

app.listen(port, () => {
    console.log("Servidor esta corriendo correctamente en el puerto " +port);
})