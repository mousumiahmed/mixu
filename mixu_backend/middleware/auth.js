const jwt = require('jsonwebtoken');


module.exports = function(req, res, next) {
const authHeader = req.header('Authorization') || req.header('x-auth-token');
if (!authHeader) return res.status(401).json({ msg: 'No token provided' });


const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.userId = payload.id;
next();
} catch (e) {
return res.status(401).json({ msg: 'Invalid token' });
}
};