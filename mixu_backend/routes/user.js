const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');


const router = express.Router();


// get my profile
router.get('/me', auth, async (req, res) => {
const user = await User.findById(req.userId).select('-passwordHash');
res.json(user);
});


// update profile
router.put('/me', auth, async (req, res) => {
const updates = (({ name, bio, age, gender, location, photos }) => ({ name, bio, age, gender, location, photos }))(req.body);
const user = await User.findByIdAndUpdate(req.userId, updates, { new: true }).select('-passwordHash');
res.json(user);
});


// get user by id (public)
router.get('/:id', async (req, res) => {
const user = await User.findById(req.params.id).select('-passwordHash');
if (!user) return res.status(404).json({ msg: 'Not found' });
res.json(user);
});


module.exports = router;