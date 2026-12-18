import { Router } from 'express';
import User from '../models/User.js';
import Video from '../models/Video.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('name avatar subscribers createdAt');
  if (!user) return res.status(404).json({ message: 'Channel not found' });
  const videos = await Video.find({ owner: user._id }).sort({ createdAt: -1 });
  res.json({ user, videos });
});
router.post('/:id/subscribe', protect, async (req, res) => {
  if (req.params.id === String(req.user._id)) return res.status(400).json({ message: 'You cannot subscribe to yourself' });
  const channel = await User.findById(req.params.id);
  if (!channel) return res.status(404).json({ message: 'Channel not found' });
  const exists = channel.subscribers.some(id => id.equals(req.user._id));
  channel.subscribers = exists ? channel.subscribers.filter(id => !id.equals(req.user._id)) : [...channel.subscribers, req.user._id];
  await channel.save();
  res.json({ subscribed: !exists, subscribers: channel.subscribers.length });
});
export default router;
