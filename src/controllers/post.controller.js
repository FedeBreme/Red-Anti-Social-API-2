const { Post, User, Comment, Tag, Image } = require('../db/models');

const createPost = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { content } = req.body;
    const post = await Post.create({
      content,
      userId,
      creationDate: new Date()
    });
    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating the post' });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'nickName', 'email'] },
        { model: Comment, as: 'comments', attributes: ['id', 'message', 'userId'] },
        { model: Tag, as: 'tags', attributes: ['id', 'tag'] },
        { model: Image, as: 'images', attributes: ['id', 'url'] }
      ]
    });
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching posts' });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'nickName', 'email'] },
        { model: Tag, as: 'tags', attributes: ['id', 'tag'] },
        { model: Image, as: 'images', attributes: ['id', 'url'] },
        { model: Comment, as: 'comments', attributes: ['id', 'message', 'userId'] }
      ]
    });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching the post' });
  }
};

const updatePost = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    await post.update(req.body);

    if (Array.isArray(req.body.tagIds)) {
      await post.setTags(req.body.tagIds);
    }

    const updatedPost = await Post.findByPk(req.params.id, {
      include: [{ model: Tag, as: 'tags' }]
    });

    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating the post' });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    await post.destroy();
    res.json({ message: 'Post deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting the post' });
  }
};

const addTagsToPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const { tagIds } = req.body;

    if (!Array.isArray(tagIds)) {
      return res.status(400).json({ error: 'tagIds must be an array' });
    }

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    await post.addTags(tagIds);

    const updatedPost = await Post.findByPk(postId, {
      include: [{ model: Tag, as: 'tags' }]
    });

    res.status(200).json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error adding tags to the post' });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  addTagsToPost
};
