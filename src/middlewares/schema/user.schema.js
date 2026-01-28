const Joi = require('joi');

const userSchema = Joi.object({
    nickname: Joi.string().max(25).required(),
    email: Joi.string().email().required()
})

module.exports = userSchema;