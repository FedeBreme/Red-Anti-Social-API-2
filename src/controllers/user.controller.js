const { Sequelize } = require('sequelize');
const { User } = require('../db/models');

const createUser = async (req, res) => {
    try {
        await User.create(req.body);
        res.status(201).json({ message: 'User created' });
    } catch (error) {
        if (error instanceof Sequelize.UniqueConstraintError) {
            return res.status(409).json({ error: 'Nickname is already in use' });
        }
        console.error(error);
        res.status(500).json({ error: 'Error creating user' });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching users' });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching user' });
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        await user.update(req.body);
        res.status(200).json({ message: 'User updated', user });
    } catch (error) {
        if (error instanceof Sequelize.UniqueConstraintError) {
            return res.status(409).json({ error: 'Nickname is already in use' });
        }
        res.status(500).json({ error: 'Error updating user' });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        console.log(user)
        if (!user) return res.status(404).json({ error: 'User not found' });
        await user.destroy();
        res.status(204).send(); // No Content
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error deleting user' });
    }
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};
