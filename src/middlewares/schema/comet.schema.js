const Joi = require("joi");

const comentSchema = Joi.object({
    postId: Joi.number().integer().positive().required(),
    userId: Joi.number().integer().positive().required(),
    message: Joi.string().min(1).max(300).required(),
    creationDate: Joi.date().optional()
});

module.exports = { comentSchema };