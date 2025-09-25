import fs from 'fs';
import http from 'http';
import https from 'https';
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();
const PORT = process.env.PORT || 3000;
const HTTPS_PORT = process.env.HTTPS_PORT || 3443;

// HTTP Server
http.createServer(app).listen(PORT, () => {
    console.log(`🚀 HTTP Server is running on http://localhost:${PORT}`);
});

// HTTPS Server
try {
    https.createServer({
        key: fs.readFileSync('key.pem'),
        cert: fs.readFileSync('cert.pem'),
    }, app).listen(HTTPS_PORT, () => {
        console.log(`🔒 HTTPS Server is running on https://localhost:${HTTPS_PORT}`);
    });
} catch (error) {
    console.log('HTTPS server not started (certificates not found):', error.message);
}