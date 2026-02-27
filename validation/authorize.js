import Joi from 'joi'


export const registerSchema = Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().min(8).email().required(),
    password: Joi.string().required(),
})

export const loginSchema = Joi.object({
    email: Joi.string().email(),
    password: Joi.string().min(8).required(),
})