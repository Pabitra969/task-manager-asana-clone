module.exports = (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Not authenticated - you are not an admin' });
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
  next();
};