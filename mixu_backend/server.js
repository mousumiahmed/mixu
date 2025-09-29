require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');


const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const swipeRoutes = require('./routes/swipe');
const chatSocket = require('./middleware/sockets/chat');


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/swipe', swipeRoutes);


const PORT = process.env.PORT || 4000;
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
chatSocket(io);


mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
})
.catch(err => {
console.error('Mongo connection error', err);
process.exit(1);
});