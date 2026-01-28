const { Sequelize } = require('sequelize');
const { Tag } = require('../db/models');

const getTags = async (req, res) => {
    try {
        const tags = await Tag.findAll();
        res.status(200).json(tags);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching tags' });
    }
};

const createTag = async (req, res) => {
    try {
        await Tag.create(req.body);
        res.status(201).json({ message: 'Tag created successfully' });
    } catch (error) {
        if (error instanceof Sequelize.UniqueConstraintError) {
            return res.status(409).json({ error: 'Tag already exists' });
        }
        console.error(error);
        res.status(500).json({ error: 'Error creating tag' });
    }
};

const deleteTag = async (req, res) => {
    try {
        const idTag = req.params.id;
        const tag = await Tag.findByPk(idTag);

        if (!tag) {
            return res.status(404).json({ message: "Tag not found" });
        }

        await tag.destroy();
        res.status(202).json({ message: "Tag deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const editTag = async (req, res) => {
    try {
        const idTag = req.params.id;
        const { tag } = req.body;

        if (!tag || typeof tag !== "string") {
            return res.status(400).json({ error: "Invalid tag value" });
        }

        const label = await Tag.findByPk(idTag);

        if (!label) {
            return res.status(404).json({ message: "Tag not found" });
        }

        label.tag = tag;
        await label.save();

        res.status(202).json({ message: "Tag updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getTags,
    createTag,
    deleteTag,
    editTag
};
