const { comentSchema } = require("./schema/comet.schema");

const validateCommentId = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "Comment ID must be a valid number" });
    }

    next();
};

const validateCreateComment = (req, res, next) => {
    const { error } = comentSchema.validate(req.body);

    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    next();
};

const validateUpdateComment = (req, res, next) => {
    const { error } = comentSchema.validate(req.body);

    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    next();
};

module.exports = {
    validateCommentId,
    validateCreateComment,
    validateUpdateComment
};
