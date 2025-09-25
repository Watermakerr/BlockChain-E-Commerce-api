import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to BlockChain E-commerce API',
    version: '1.0.0',
    status: 'Server is running'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Start HTTP server
app.listen(PORT, () => {
  console.log(`🚀 HTTP Server is running on http://localhost:${PORT}`);
  console.log(`📱 Access the API at: http://localhost:${PORT}`);
});

export default app;