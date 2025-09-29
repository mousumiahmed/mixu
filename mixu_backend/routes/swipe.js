const express = require('express');
const User = require('../models/User');
const Match = require('../models/Match');
const auth = require('../middleware/auth');


const router = express.Router();


// candidates - simple: users not me and not already liked
router.get('/candidates', auth, async (req, res) => {
try {
const me = await User.findById(req.userId);
const excluded = [req.userId, ...(me.likes || []), ...(me.likedBy || [])];
const candidates = await User.find({ _id: { $nin: excluded } }).select('-passwordHash').limit(50);
res.json(candidates);
} catch (err) { res.status(500).json({ msg: 'Server error' }); }
});


// like a user
router.post('/like/:id', auth, async (req, res) => {
try {
const targetId = req.params.id;
if (targetId === req.userId) return res.status(400).json({ msg: 'Cannot like yourself' });


const me = await User.findById(req.userId);
const target = await User.findById(targetId);
if (!target) return res.status(404).json({ msg: 'User not found' });


if (!me.likes.includes(targetId)) {
me.likes.push(targetId);
await me.save();
}


// if target already liked me -> create match
const isMatched = target.likes.includes(req.userId);
if (isMatched) {
const existing = await Match.findOne({ users: { $all: [req.userId, targetId] } });
if (!existing) {
const match = new Match({ users: [req.userId, targetId] });
await match.save();
}
return res.json({ matched: true });
}


res.json({ matched: false });
} catch (err) { console.error(err); res.status(500).json({ msg: 'Server error' }); }
});


module.exports = router;