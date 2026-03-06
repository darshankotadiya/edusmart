const jwt = require('jsonwebtoken');

// ❗ PROPER MIDDLEWARE SETUP
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            // 'your_jwt_secret' tamara login logic sathe match thavo joie
            const decoded = jwt.verify(token, 'your_jwt_secret'); 
            req.user = decoded;
            next();
        } catch (error) {
            res.status(401).json({ msg: 'Not authorized' });
        }
    }
    if (!token) {
        res.status(401).json({ msg: 'No token, authorization denied' });
    }
};

module.exports = { protect };