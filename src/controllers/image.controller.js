const { cloudinary } = require('../config/cloudinary.config');
const { Image, Post } = require('../db/models');

const uploadImageToPost = async (req, res) => {
    try {
        const { postId } = req.params;

        const post = await Post.findByPk(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

        const cloud = await cloudinary.uploader.upload(base64Image, {
            folder: 'social'
        });

        // Save image record with postId reference
        const newImage = await Image.create({
            url: cloud.secure_url,
            postId: post.id
        });

        res.status(200).json({
            message: 'Image uploaded successfully',
            image: newImage
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Upload failed', error: err.message });
    }
};

const getImages = async (req, res) => {
    try {
        const images = await Image.findAll()
        res.status(200).json(images);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error retrieving images', error: err.message });
    }
};

const removeImage = async (req, res) => {
    try {
        const image = await Image.findByPk(req.params.id);
        if (!image) return res.status(404).json({ error: 'Image not found' });

        await image.destroy();
        res.status(204).send(); // No Content
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting image', error: err.message });
    }
};

module.exports = {
    uploadImageToPost,
    getImages,
    removeImage
};
