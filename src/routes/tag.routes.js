const { Router } = require('express');
const router = Router();
const { tag } = require('../controllers')

/**
 * @swagger
 * components:
 *   schemas:
 *     Tag:
 *       type: object
 *       required: [tag]
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated tag ID
 *         tag:
 *           type: string
 *           description: Tag name/label
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /tags:
 *   get:
 *     summary: Get all tags
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: List of tags
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tag'
 *       500:
 *         description: Server error
 */
router.get('/', tag.getTags);

/**
 * @swagger
 * /tags:
 *   post:
 *     summary: Create a new tag
 *     tags: [Tags]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tag]
 *             properties:
 *               tag:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tag created
 *       409:
 *         description: Tag already exists
 *       500:
 *         description: Server error
 */
router.post('/', tag.createTag);

/**
 * @swagger
 * /tags/{id}:
 *   put:
 *     summary: Update a tag by ID
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tag]
 *             properties:
 *               tag:
 *                 type: string
 *     responses:
 *       202:
 *         description: Tag updated
 *       400:
 *         description: Invalid tag value
 *       404:
 *         description: Tag not found
 *       500:
 *         description: Server error
 */
router.put("/:id", tag.editTag);

/**
 * @swagger
 * /tags/{id}:
 *   delete:
 *     summary: Delete a tag by ID
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       202:
 *         description: Tag deleted
 *       404:
 *         description: Tag not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", tag.deleteTag);

module.exports = router;