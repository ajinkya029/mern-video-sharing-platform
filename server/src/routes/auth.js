import { Router } from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { sendToken } from '../utils/token.js';
const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email is already registered' });
    const user = await User.create({ name, email, password });
    sendToken(user, res, 201);
  } catch (e) { res.status(500).json({ message: e.message }); }
});
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: (req.body.email || '').toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(req.body.password || ''))) return res.status(401).json({ message: 'Invalid email or password' });
    sendToken(user, res);
  } catch (e) { res.status(500).json({ message: e.message }); }
});
router.post('/logout', (_req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
  res.json({ message: 'Signed out' });
});
router.get('/me', protect, (req, res) => res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, avatar: req.user.avatar } }));
export default router;
