import express from 'express';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
import setupSwagger from './config/swagger.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup Swagger Documentation
setupSwagger(app);

// Routes
app.use('/', routes);        // Mount routes at root path
app.use('/api', routes);     // Also available at /api

// Error handling middleware
app.use(errorHandler);

export default app;
