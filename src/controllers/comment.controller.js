const { Comment } = require("../db/models");
const { Op } = require("sequelize");

const getComments = async (req, res) => {
    try {
        const monthsFilter = parseInt(req.query.months) || 6;
        const limitDate = new Date();
        limitDate.setMonth(limitDate.getMonth() - monthsFilter);

        const comments = await Comment.findAll({
            attributes: ["message", "creationDate"],
            where: {
                creationDate: {
                    [Op.gte]: limitDate
                }
            }
        });

        // Transform to the expected response format
        const formattedComments = comments.map(comment => ({
            comentario: comment.message,
            fecha: comment.creationDate
        }));

        res.status(200).json(formattedComments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getComment = async (req, res) => {
    try {
        const commentId = req.params.id;
        const monthsFilter = Math.max(parseInt(req.query.months) || 6, 0);
        const limitDate = new Date();
        limitDate.setMonth(limitDate.getMonth() - monthsFilter);

        const comment = await Comment.findOne({
            where: {
                id: commentId,
                creationDate: {
                    [Op.gte]: limitDate
                }
            }
        });

        if (!comment) {
            return res.status(404).json({ message: "Comment not found or does not meet the time limit" });
        }

        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createComment = async (req, res) => {
    try {
        const userId = req.params.userId;
        const postId = req.params.postId;
        const { message } = req.body;

        // No need to explicitly set creationDate since we added a defaultValue in the model
        const newComment = await Comment.create({
            postId,
            userId,
            message
        });

        res.status(201).json(newComment);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error creating comment" });
    }
};

const updateComment = async (req, res) => {
    try {
        const commentId = req.params.id;
        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }

        await comment.update(req.body);
        res.status(200).json(comment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteComment = async (req, res) => {
    try {
        const commentId = req.params.id;
        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        await comment.destroy();
        res.status(200).json({ message: "Comment successfully deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getComments,
    getComment,
    createComment,
    updateComment,
    deleteComment
};