// importar la libreria de mongoose 
const { Schema, model } = require("mongoose");

// crear esquema ( estructura de cada documento de tipo proyecto)
const ProjectSchema = Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true
        
    },
    state:{
        type: String,
        required: true
    },
    imagen:{
        type: String,
        default: "default.png"
    },
    create_at:{
        type: Date,
        default: Date.now
    }
});
// crear el modelo, indicarle la coleccion donde se va a guardar los docs


//exportar el modelo 
module.exports = model("Project", ProjectSchema, "projects");