
import Joi from "joi"

export const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().required(), // email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } })
    password: Joi.string().required(), // .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
    role: Joi.string()
})

export const loginSchema = Joi.object({
    username: Joi.string(),
    email: Joi.string().email().required(),
    password: Joi.string().required()
})

