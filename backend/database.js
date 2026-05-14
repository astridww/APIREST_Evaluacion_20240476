import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.connect(config.db.URI);

//--- COMPROBAR QUE TODO FUNCIONA

//Creo una constante que es igual a la conexión
const connection = mongoose.connection;

connection.once("open", ()=>{
    console.log("DB is connected")
})

connection.on("disconnected", ()=>{
    console.log("DB is disconnected")
})

connection.on("error", (error)=>{
    console.log("error found" + error)
})