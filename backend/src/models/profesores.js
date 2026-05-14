/*
    Campos:
        name
        lastName
        email
        password
        phone
        hireDate
        isActive
        isVerified
        loginAttempts
        timeOut
*/

import { Schema, model } from "mongoose";

const profesoresSchema = new Schema(
    {
        name:{
            type: String
        },
        lastName:{
            type: String
        },
        email:{
            type: String
        },
        password:{
            type: String
        },
        phone:{
            type: String
        },
        hireDate:{
            type: Date
        },
        isActive:{
            type: Boolean
        },
        isVerified:{
            type: Boolean
        },
        loginAttempts:{
            type: Number
        },
        timeOut:{
            type: Date
        },
    },{
        timestamps: true,
        strict: false,
    },
);

export default model("Profesores", profesoresSchema);