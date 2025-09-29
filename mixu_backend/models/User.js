const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
passwordHash: { type: String, required: true },
bio: { type: String },
age: { type: Number },
gender: { type: String },
location: { type: String },
photos: [{ type: String }],
likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });


module.exports = mongoose.model('User', UserSchema);