import rateLimit from "express-rate-limit";

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, //15 minutos
    max: 10, //maximo de solicitudes HTTP
    message: {
        status: 429,
        error: "Too many request"
    }
})

export default limiter;