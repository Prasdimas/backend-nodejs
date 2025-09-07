import express from 'express';
import { Register, Login, Logout, editUser, getUsers, deleteUser } from "../controllers/UserController.js";
import { click, getAllHistoryByUser, getHistoryByUserAndCategory, deleteHistory } from "../controllers/ApiController.js";
import { verifyToken } from "../middleware/VerifyToken.js";
import { refreshToken } from "../controllers/RefreshToken.js";
import { validateRegister, validateLogin, validateClick } from "../middleware/Validate.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Users
 *   - name: Auth
 *   - name: AI Content
 *   - name: History
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */
router.get('/users', verifyToken, getUsers);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - whatsapp
 *               - password
 *               - confPassword
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               whatsapp:
 *                 type: integer
 *               confPassword:
 *                 type: string
 *               whatsapp:
 *                 type: string
 *     responses:
 *       200:
 *         description: Registration successful
 */
router.post('/users', validateRegister, Register);

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login and get access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', validateLogin, Login);

/**
 * @swagger
 * /token:
 *   get:
 *     summary: Get a new access token using refresh token
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: New access token
 */
router.get('/token', refreshToken);

/**
 * @swagger
 * /logout:
 *   delete:
 *     summary: Logout user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 */
router.delete('/logout', verifyToken, Logout);

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Edit user (only admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID of the user
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               click:
 *                 type: integer
 *     responses:
 *       200:
 *         description: User updated
 */
router.patch("/users/:id", verifyToken, editUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user (only admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete("/users/:id", verifyToken, deleteUser);

/**
 * @swagger
 * /click:
 *   post:
 *     summary: Process click, reduce quota, save history and call external API
 *     tags: [AI Content]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - text
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *               text:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       200:
 *         description: Click processed successfully
 */
router.post('/click', verifyToken, validateClick, click);

/**
 * @swagger
 * /history/{userId}:
 *   get:
 *     summary: Get all history by user ID
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of history
 */
router.get('/history/:userId', verifyToken, getAllHistoryByUser);

/**
 * @swagger
 * /history/{userId}/{category}:
 *   get:
 *     summary: Get history by user ID and category
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *       - name: category
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: History data
 */
router.get('/history/:userId/:category', verifyToken, getHistoryByUserAndCategory);

/**
 * @swagger
 * /history/{userId}/{category}:
 *   delete:
 *     summary: Delete history by user ID and category
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *       - name: category
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: History deleted
 */
router.delete('/history/:userId/:category', verifyToken, deleteHistory);

export default router;
