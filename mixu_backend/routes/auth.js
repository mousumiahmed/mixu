const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const router = express.Router();


router.post('/register', async (req, res) => {
try {
const { name, email, password } = req.body;
if (!name || !email || !password) return res.status(400).json({ msg: 'Missing fields' });


const existing = await User.findOne({ email });
if (existing) return res.status(400).json({ msg: 'Email already registered' });


const salt = await bcrypt.genSalt(10);
const passwordHash = await bcrypt.hash(password, salt);


const user = new User({ name, email, passwordHash });
await user.save();


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
} catch (err) {
console.error(err);
res.status(500).json({ msg: 'Server error' });
}
});


router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
if (!email || !password) return res.status(400).json({ msg: 'Missing fields' });


const user = await User.findOne({ email });
if (!user) return res.status(400).json({ msg: 'Invalid credentials' });


const matched = await bcrypt.compare(password, user.passwordHash);
if (!matched) return res.status(400).json({ msg: 'Invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
} catch (err) {
console.error(err);
res.status(500).json({ msg: 'Server error' });
}
});


module.exports = router;