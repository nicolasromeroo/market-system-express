
import Joi from "joi"

export const productSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    stock: Joi.number().min(0).required(),
    price: Joi.number().required(),
    tags: Joi.array().items(Joi.string().valid("Nuevo", "Destacado", "Promo")), // c/elemento str en lista de valores válidos
})