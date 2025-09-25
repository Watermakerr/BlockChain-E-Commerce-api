import { Router } from "express";
import authRoutes from './authRoutes.js';

const router = Router();

/**
 * @swagger
 * /:
 *   get:
 *     summary: Welcome message
 *     description: Returns a welcome message and API information
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Welcome to BlockChain E-commerce API"
 *                 version:
 *                   type: string
 *                   example: "1.0.0"
 *                 status:
 *                   type: string
 *                   example: "Server is running"
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to BlockChain E-commerce API',
    version: '1.0.0',
    status: 'Server is running'
  });
});

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     description: Returns server health status and uptime
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-09-26T10:30:00.000Z"
 *                 uptime:
 *                   type: number
 *                   example: 3600.123
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * @swagger
 * /docs:
 *   get:
 *     summary: API Documentation
 *     description: Redirects to Swagger UI documentation
 *     tags: [Health]
 *     responses:
 *       302:
 *         description: Redirect to API docs
 */
router.get('/docs', (req, res) => {
  res.redirect('/api-docs');
});

// Authentication routes
router.use('/auth', authRoutes);

// Debug routes
import { getUserCount, getAllUsers, clearAllUsers } from '../service/authService.js';

/**
 * @swagger
 * /debug/users:
 *   get:
 *     summary: Debug - List all users (development only)
 *     tags: [Debug]
 *     responses:
 *       200:
 *         description: List of users in memory
 */
router.get('/debug/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    const count = await getUserCount();
    res.json({
      success: true,
      count,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database error',
      error: error.message
    });
  }
});

/**
 * @swagger
 * /debug/clear-users:
 *   delete:
 *     summary: Debug - Clear all users from memory
 *     tags: [Debug]
 *     responses:
 *       200:
 *         description: All users cleared
 */
router.delete('/debug/clear-users', async (req, res) => {
  try {
    const result = await clearAllUsers();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;