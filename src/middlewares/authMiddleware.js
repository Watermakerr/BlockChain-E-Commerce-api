import { verifyToken } from "../utils/token";

export function authMiddleware(req, res, next) {
    const header = req.headers['authorization'];
    const token = header?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try{
        req.user = verifyToken(token);
        if (!req.user) {
            return res.status(401).json({ message: 'Invalid token' });
        }
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    next();
}