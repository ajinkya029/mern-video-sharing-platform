import jwt from 'jsonwebtoken';
export function sendToken(user, res, status = 200) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  res.status(status).json({ user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar } });
}
