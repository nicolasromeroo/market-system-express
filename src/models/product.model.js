import mongoose, { Schema } from "mongoose";

const productsCollection = "products";

const productSchema = new Schema({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
  },
  cantidadBultos: {
    type: Number,
    default: 0,
  },
  unidadesPorBulto: {
    type: Number,
    required: true,
  },
  lastDeliveryDate: {
    type: Number,
    default: null,
  },
  expirationDates: {
    type: [
      {
        date: { type: Date, required: true },
        stock: { type: Number, default: 0 },
      },
    ],
    default: [],
  },
  position: {
    type: String,
    default: null,
  },
  price: {
    type: Number,
  },
  tags: [
    {
      type: String,
      enum: ["Nuevo", "Destacado", "Promo"], // valores válidos
      default: "Nuevo",
    },
  ],
  inventoryHistory: [
    {
      date: { type: Date, default: Date.now },
      action: { type: String, enum: ["entrada", "salida", "ajuste"] },
      quantity: Number,
      operador: { type: Schema.Types.ObjectId, ref: "User" },
    },
  ],
  minStock: {
    type: Number,
    default: 0,
  },
});

const Product = mongoose.model("Product", productSchema, productsCollection);

export default Product;
