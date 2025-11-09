import express from "express";
import cors from "cors";
import envsConfig from "./config/envs.config.js";
import connectToMongo from "./db/connect.js";
import { setupSwagger } from "./config/swagger.config.js";

import authRoutes from "./routes/auth.routes.js";
import productsRoutes from "./routes/products.routes.js";

connectToMongo();
const app = express();

app.use(express.json());
app.use(cors());

// Configuración de Swagger
setupSwagger(app);

app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);

app.listen(envsConfig.PORT, () => {
  console.log("Servidor express conectado con éxito.");
});
