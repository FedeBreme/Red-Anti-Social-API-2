// src/db/models/post.js
'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    static associate(models) {
      Post.belongsTo(models.User, { as: 'user', foreignKey: 'userId' });
      Post.hasMany(models.Comment, { as: 'comments', foreignKey: 'postId' });
      Post.hasMany(models.Image, { as: 'images', foreignKey: 'postId' });

      Post.belongsToMany(models.Tag, {
        through: 'PostTag',
        as: 'tags',
        foreignKey: 'postId',
        otherKey: 'tagId'
      });
    }
  }
  Post.init({
    userId: DataTypes.INTEGER,
    content: DataTypes.TEXT,
    creationDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Post',
  });
  return Post;
};
