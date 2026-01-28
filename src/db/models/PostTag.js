'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PostTag extends Model {
    static associate(models) {
    }
  }
  PostTag.init({
    postId: {
      type: DataTypes.INTEGER,
      references: { model: 'Posts', key: 'id' }
    },
    tagId: {
      type: DataTypes.INTEGER,
      references: { model: 'Tags', key: 'id' }
    }
  }, {
    sequelize,
    modelName: 'PostTag',
    timestamps: false
  });
  return PostTag;
};
