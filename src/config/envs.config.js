import dotenv from "dotenv"
import { __dirname } from "../../path.js"

dotenv.config(__dirname)

export default {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    SECRET_KEY: process.env.SECRET_KEY,
    REFRESH_SECRET_KEY: process.env.REFRESH_SECRET_KEY
}



