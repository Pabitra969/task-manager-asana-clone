const express = require('express');
const path = require('path');
require('dotenv').config();
const cors = require('cors');
const { initializeDb } = require('./config/db');

// Routes
const commentRoutes = require('./routes/commentRoutes');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const projectRoutes = require('./routes/projectRoutes');
const statusRoutes = require('./routes/statusRoutes');

const app = express();
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"], // admin panel & user panel
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use('/upload', express.static(path.join(__dirname, process.env.UPLOAD_DIR || 'upload')));

// API
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/statuses', statusRoutes);

// Health check)

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;

initializeDb().then(() => {
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}).catch(err => {
  console.error('Failed to initialize DB', err);
  process.exit(1);
});
