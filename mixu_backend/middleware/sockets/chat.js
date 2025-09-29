const jwt = require('jsonwebtoken');


module.exports = (io) => {
io.use((socket, next) => {
const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization;
if (!token) return next(new Error('No token'));
const raw = token.startsWith('Bearer ') ? token.slice(7) : token;
try {
const payload = jwt.verify(raw, process.env.JWT_SECRET);
socket.userId = payload.id;
next();
} catch (e) {
next(new Error('Invalid token'));
}
});


io.on('connection', (socket) => {
console.log('Socket connected', socket.userId);
socket.join(socket.userId);


socket.on('private_message', ({ to, text }) => {
// forward to recipient
io.to(to).emit('private_message', { from: socket.userId, text, at: Date.now() });
});


socket.on('disconnect', () => {
console.log('Socket disconnected', socket.userId);
});
});
};