import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Video from './models/Video.js';
import Comment from './models/Comment.js';

const demoVideos = [
  { title: 'Build a Modern React App', description: 'A practical introduction to component-driven UI development.', category: 'Technology', duration: '18:42', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900' },
  { title: 'Beautiful Places to Explore', description: 'A short collection of scenic travel inspiration.', category: 'Travel', duration: '12:08', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900' },
  { title: 'The Art of Making Coffee', description: 'Slow down and enjoy a better cup of coffee.', category: 'Lifestyle', duration: '08:31', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900' },
  { title: 'JavaScript Tips for Developers', description: 'Useful patterns and concepts for everyday JavaScript.', category: 'Education', duration: '22:15', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900' },
  { title: 'A Relaxing Nature Escape', description: 'Take a few minutes away from the noise.', category: 'Entertainment', duration: '06:14', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900' },
  { title: 'Designing Better Interfaces', description: 'Simple ideas for clean, usable product design.', category: 'Technology', duration: '15:39', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', thumbnailUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=900' }
];

async function seed() {
  await connectDB();
  await Promise.all([Comment.deleteMany({}), Video.deleteMany({}), User.deleteMany({})]);
  const users = await User.create([
    { name: 'Alex Morgan', email: 'alex@example.com', password: 'Password123!' },
    { name: 'Maya Chen', email: 'maya@example.com', password: 'Password123!' }
  ]);
  const videos = await Video.insertMany(demoVideos.map((v, i) => ({ ...v, owner: users[i % users.length]._id, views: 1200 + i * 873 })));
  videos[0].likes.push(users[1]._id); await videos[0].save();
  await Comment.create({ video: videos[0]._id, user: users[1]._id, text: 'Great walkthrough — very helpful!' });
  users[0].subscribers.push(users[1]._id); await users[0].save();
  console.log(`Seeded ${users.length} users and ${videos.length} videos.`);
  console.log('Login: alex@example.com or maya@example.com / Password123!');
  await mongoose.disconnect();
}
seed().catch(async e => { console.error(e); await mongoose.disconnect(); process.exit(1); });
