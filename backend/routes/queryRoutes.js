import express from 'express';
import Query from '../models/Query.js';

const router = express.Router();

// @route   POST /api/queries
// @desc    Submit a new inquiry / location request / packaging food suggestion / feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, location, queryType, suggestedFood, rating, message } = req.body;
    const type = queryType || 'location_request';

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required.'
      });
    }

    if (type !== 'feedback' && (!phone || !location)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both phone number and location.'
      });
    }

    const newQuery = new Query({
      name,
      email,
      phone: phone || '',
      location: location || '',
      queryType: type,
      suggestedFood: suggestedFood || '',
      rating: rating !== undefined ? Number(rating) : undefined,
      message: message || ''
    });

    const savedQuery = await newQuery.save();
    res.status(201).json({
      success: true,
      message:
        type === 'feedback'
          ? 'Thank you! Your feedback has been saved.'
          : 'Thank you! Your inquiry has been submitted successfully.',
      data: savedQuery
    });
  } catch (error) {
    console.error('Error saving query:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while submitting your request. Please try again.'
    });
  }
});

// @route   GET /api/queries
// @desc    Fetch all queries (for admin review)
router.get('/', async (req, res) => {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: queries.length,
      data: queries
    });
  } catch (error) {
    console.error('Error fetching queries:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching queries.'
    });
  }
});

export default router;
