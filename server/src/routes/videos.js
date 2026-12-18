import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Video from '../models/Video.js';
import Comment from '../models/Comment.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const uploadDir = path.resolve('uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({ storage, limits: { fileSize: 500 * 1024 * 1024 }, fileFilter: (_req, file, cb) => {
  const ok = file.mimetype.startsWith('video/') || file.mimetype.startsWith('image/');
  cb(ok ? null : new Error('Only video and image files are allowed'), ok);
}});
const populate = { path: 'owner', select: 'name avatar subscribers' };

router.get('/', async (req, res) => {
  const { q, category, sort = 'newest', limit = 30 } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (q) filter.$text = { $search: q };
  const sortBy = sort === 'popular' ? { views: -1 } : { createdAt: -1 };
  const videos = await Video.find(filter).populate(populate).sort(sortBy).limit(Math.min(Number(limit) || 30, 100));
  res.json(videos);
});
router.get('/mine', protect, async (req, res) => {
  res.json(await Video.find({ owner: req.user._id }).sort({ createdAt: -1 }));
});
router.get('/:id', async (req, res) => {
  const video = await Video.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true }).populate(populate);
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json(video);
});
router.post('/', protect, upload.fields([{ name: 'video', maxCount: 1 }, { name: 'thumbnail', maxCount: 1 }]), async (req, res) => {
  if (!req.files?.video?.[0]) return res.status(400).json({ message: 'A video file is required' });
  const video = await Video.create({
    title: req.body.title, description: req.body.description, category: req.body.category || 'Other',
    videoUrl: `/uploads/${req.files.video[0].filename}`,
    thumbnailUrl: req.files.thumbnail?.[0] ? `/uploads/${req.files.thumbnail[0].filename}` : '',
    owner: req.user._id
  });
  res.status(201).json(await video.populate(populate));
});
router.post('/:id/like', protect, async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: 'Video not found' });
  const liked = video.likes.some(id => id.equals(req.user._id));
  video.likes = liked ? video.likes.filter(id => !id.equals(req.user._id)) : [...video.likes, req.user._id];
  await video.save();
  res.json({ liked: !liked, likes: video.likes.length });
});
router.get('/:id/comments', async (req, res) => {
  res.json(await Comment.find({ video: req.params.id }).populate('user', 'name avatar').sort({ createdAt: -1 }));
});
router.post('/:id/comments', protect, async (req, res) => {
  if (!req.body.text?.trim()) return res.status(400).json({ message: 'Comment cannot be empty' });
  const comment = await Comment.create({ video: req.params.id, user: req.user._id, text: req.body.text.trim() });
  res.status(201).json(await comment.populate('user', 'name avatar'));
});
router.delete('/:id', protect, async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: 'Video not found' });
  if (!video.owner.equals(req.user._id)) return res.status(403).json({ message: 'Not your video' });
  await Comment.deleteMany({ video: video._id });
  await video.deleteOne();
  res.json({ message: 'Video deleted' });
});
export default router;
