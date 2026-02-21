const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const router = express.Router();

// Signup Route
router.post('/signup', async (req, res) => {
    const { userid, username, email, password, phone } = req.body;

    if (!userid || !username || !email || !password || !phone) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Check if user already exists
        const userResult = await db.query('SELECT * FROM netflix WHERE email = $1 OR userid = $2', [email, userid]);
        if (userResult.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists (email or userid)' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert new user
        const newUser = await db.query(
            'INSERT INTO netflix (userid, username, email, password, phone) VALUES ($1, $2, $3, $4, $5) RETURNING id, userid, email',
            [userid, username, email, hashedPassword, phone]
        );

        res.status(201).json({ message: 'User created', user: newUser.rows[0] });
    } catch (err) {
        console.error('Signup Error:', err);
        console.error('Signup Error Stack:', err.stack);
        res.status(500).json({ message: 'Server error', error: err.message, detail: err.detail });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        // efficient check for user
        const userResult = await db.query('SELECT * FROM netflix WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const user = userResult.rows[0];

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.json({ message: 'Login successful', user: { id: user.id, email: user.email } });
    } catch (err) {
        console.error('Login Error:', err);
        console.error('Login Error Stack:', err.stack); // Added stack trace
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
