const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.get('/', (req, res) => {
    res.send('Hello from the API!');
});

router.get("/pass/:pass", (req, res) => {
    const pass = req.params.pass;
    const hashPass = bcrypt.hashSync(pass, parseInt(process.env.HASH_SALT));
    res.json({
        message: "Password hashed successfully",
        hash: hashPass
    });
});

router.get("/get-token", (req, res) => {
    const userData = {
        id: 420,
        name: "Some user",
        email: "user@example.com",
        role: "admin",
    }

    const token = jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: '1h', algorithm: 'HS256' });

    res.json({
        message: "Token generated successfully",
        token: token
    });
})

router.get("/verify-token", (req, res) => {
    const token = req.headers.authorization;
    if (!token || !token.startsWith('Bearer ')){
        return res.status(401).json({ message: "No token provided"});
    }

    const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
    if (!decoded) {
        return res.status(401).json({ message: "Invalid token" });
    }
    res.json({
        message: "Token is valid",
        user: decoded
    });
})

module.exports = router;
