const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });
    const result = await db.query('SELECT user_id, full_name, email, password_hash, role FROM users WHERE lower(email) = lower($1)', [email]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) return res.status(401).json({ error: 'Invalid email or password.' });
    const token = jwt.sign({ userId: user.user_id, role: user.role, name: user.full_name }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.json({ token, user: { id: user.user_id, name: user.full_name, role: user.role } });
  } catch (error) { return next(error); }
}
module.exports = { login };
