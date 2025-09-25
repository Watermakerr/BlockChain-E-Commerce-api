import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { createUser, getUserByEmail, getUserByUsername, getAllUsers as getAllUsersFromDB } from '../models/userModel.js';

export async function register({ username, email, password }) {
    // Validate input
    if (!username || !email || !password) {
        throw new Error('Username, email and password are required');
    }

    if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
    }

    // Check if user already exists
    const existingUserByEmail = await getUserByEmail(email);
    const existingUserByUsername = await getUserByUsername(username);

    if (existingUserByEmail) {
        throw new Error('Email already exists');
    }

    if (existingUserByUsername) {
        throw new Error('Username already exists');
    }

    // Hash password
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user in database
    const newUser = await createUser(username, email, hashedPassword);

    // Generate JWT token
    const token = jwt.sign(
        { id: newUser.id, username: newUser.username, email: newUser.email },
        process.env.JWT_SECRET || 'your_jwt_secret_key_here',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return {
        success: true,
        message: 'User registered successfully',
        data: {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            token
        }
    };
}

export async function login({ username, password }) {
    // Validate input
    if (!username || !password) {
        throw new Error('Username and password are required');
    }

    // Find user by username in database
    const user = await getUserByUsername(username);

    if (!user) {
        throw new Error('Invalid username or password');
    }

    // Compare password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
        throw new Error('Invalid username or password');
    }

    // Generate JWT token
    const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email },
        process.env.JWT_SECRET || 'your_jwt_secret_key_here',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return {
        success: true,
        message: 'Login successful',
        data: {
            id: user.id,
            username: user.username,
            email: user.email,
            token
        }
    };
}

// Debug helpers - Development only
export async function getUserCount() {
    const users = await getAllUsersFromDB();
    return users.length;
}

export async function getAllUsers() {
    return await getAllUsersFromDB();
}

export async function clearAllUsers() {
    // This would require a DELETE query - implement carefully
    throw new Error('Clear all users not implemented for safety. Use database admin tools.');
}