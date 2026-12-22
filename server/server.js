import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from './routes/taskRoutes.js';

const { PORT = 5000, MONGO_URI } = process.env;
const app = express();

app.use(express.json());
app.use('/api/tasks', taskRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 sends errors from async handlers here
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

try {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
