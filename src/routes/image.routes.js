const { Router } = require('express');
const { uploadMiddleware } = require('../config/multer.config');
const router = Router();

//controllers
const { image } = require('../controllers');

/**
 * @swagger
 * components:
 *   schemas:
 *     Image:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         url:
 *           type: string
 *         postId:
 *           type: integer
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *   requestBodies:
 *     ImageUpload:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image]
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 */

/**
 * @swagger
 * /images:
 *   get:
 *     summary: Get all images
 *     tags: [Images]
 *     responses:
 *       200:
 *         description: List of images
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Image'
 *       500:
 *         description: Server error
 */
router.get('/', image.getImages);

/**
 * @swagger
 * /images/upload/post/{postId}:
 *   post:
 *     summary: Upload an image to a post
 *     tags: [Images]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       $ref: '#/components/requestBodies/ImageUpload'
 *     responses:
 *       200:
 *         description: Image uploaded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 image:
 *                   $ref: '#/components/schemas/Image'
 *       400:
 *         description: No file uploaded
 *       404:
 *         description: Post not found
 *       500:
 *         description: Upload failed
 */
router.post('/upload/post/:postId', uploadMiddleware.single('image'), image.uploadImageToPost);

/**
 * @swagger
 * /images/{id}:
 *   delete:
 *     summary: Delete an image by ID
 *     tags: [Images]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Image deleted
 *       404:
 *         description: Image not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', image.removeImage);

module.exports = router;