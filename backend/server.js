import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import queryRoutes from './routes/queryRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://garvitsoni:garvitsoni2005@cluster0.dtjfgri.mongodb.net/yumbitee';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/queries', queryRoutes);

// Health Check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Yumbitee API Server' });
});

// Connect to MongoDB & Start Server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });