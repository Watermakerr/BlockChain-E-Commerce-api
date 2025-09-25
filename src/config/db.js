import {Pool} from 'pg';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    ssl: false, // Disable SSL for local development
});

export default pool;
