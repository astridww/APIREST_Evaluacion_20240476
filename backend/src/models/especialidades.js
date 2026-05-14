/*
    Campos:
        specialtyName
        isAvailable
*/

import { Schema, model } from "mongoose";

const especialidadesSchema = new Schema({
    specialtyName:{
        type: String
    },
    isAvailable:{
        type: Boolean
    },
}, {
    timestamps: true,
    strict: false
})

export default model("Especialidades", especialidadesSchema);