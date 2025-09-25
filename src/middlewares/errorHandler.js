export function errorHandler(err, req, res, next) {
    console.error("Error:", err.message);
    res.status(400).json({ message: err.message || 'Internal Server Error' });
}