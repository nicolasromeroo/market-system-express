import mongoose from "mongoose"
import envsConfig from "../config/envs.config.js"

async function connectToMongo() {
    try {
        await mongoose.connect(envsConfig.MONGO_URI)
        console.log("Servidor express conectado a mongo con éxito.")
    } catch(err) {
        console.error(err)
    }
}

export default connectToMongo