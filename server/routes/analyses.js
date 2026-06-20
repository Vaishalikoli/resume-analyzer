const express = require('express');
const Analysis = require('../models/Analysis');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   POST /api/analyses
// @desc    Save a new analysis
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const {
      fileName,
      matchScore,
      matchingSkills,
      missingSkills,
      missingKeywords,
      suggestions,
      resumeText,
      jobDescription
    } = req.body;

    // Create analysis
    const analysis = await Analysis.create({
      user: req.userId,
      fileName,
      matchScore,
      matchingSkills,
      missingSkills,
      missingKeywords,
      suggestions,
      resumeText,
      jobDescription
    });

    // Add to user's analyses
    await User.findByIdAndUpdate(req.userId, {
      $push: { analyses: analysis._id }
    });

    res.status(201).json({
      success: true,
      analysis: {
        id: analysis._id,
        fileName: analysis.fileName,
        matchScore: analysis.matchScore,
        matchingSkills: analysis.matchingSkills,
        missingSkills: analysis.missingSkills,
        missingKeywords: analysis.missingKeywords,
        suggestions: analysis.suggestions,
        resumeText: analysis.resumeText?.substring(0, 1000),
        createdAt: analysis.createdAt
      }
    });

  } catch (error) {
    console.error('Save analysis error:', error);
    res.status(500).json({ error: 'Server error saving analysis' });
  }
});

// @route   GET /api/analyses
// @desc    Get all user's analyses
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const analyses = await Analysis.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .select('-resumeText -jobDescription');

    res.json({
      success: true,
      count: analyses.length,
      analyses: analyses.map(a => ({
        id: a._id,
        fileName: a.fileName,
        matchScore: a.matchScore,
        matchingSkillsCount: a.matchingSkills?.length || 0,
        missingSkillsCount: a.missingSkills?.length || 0,
        createdAt: a.createdAt
      }))
    });

  } catch (error) {
    console.error('Get analyses error:', error);
    res.status(500).json({ error: 'Server error fetching analyses' });
  }
});

// @route   GET /api/analyses/:id
// @desc    Get single analysis details
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.json({
      success: true,
      analysis: {
        id: analysis._id,
        fileName: analysis.fileName,
        matchScore: analysis.matchScore,
        matchingSkills: analysis.matchingSkills,
        missingSkills: analysis.missingSkills,
        missingKeywords: analysis.missingKeywords,
        suggestions: analysis.suggestions,
        resumeText: analysis.resumeText?.substring(0, 1000),
        jobDescription: analysis.jobDescription?.substring(0, 200),
        createdAt: analysis.createdAt
      }
    });

  } catch (error) {
    console.error('Get analysis error:', error);
    res.status(500).json({ error: 'Server error fetching analysis' });
  }
});

// @route   DELETE /api/analyses/:id
// @desc    Delete an analysis
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    // Remove from user's analyses array
    await User.findByIdAndUpdate(req.userId, {
      $pull: { analyses: analysis._id }
    });

    // Delete analysis
    await analysis.deleteOne();

    res.json({ success: true, message: 'Analysis deleted' });

  } catch (error) {
    console.error('Delete analysis error:', error);
    res.status(500).json({ error: 'Server error deleting analysis' });
  }
});

// @route   DELETE /api/analyses
// @desc    Delete all user's analyses
// @access  Private
router.delete('/', auth, async (req, res) => {
  try {
    // Delete all user's analyses
    await Analysis.deleteMany({ user: req.userId });

    // Clear user's analyses array
    await User.findByIdAndUpdate(req.userId, {
      $set: { analyses: [] }
    });

    res.json({ success: true, message: 'All analyses deleted' });

  } catch (error) {
    console.error('Clear analyses error:', error);
    res.status(500).json({ error: 'Server error clearing analyses' });
  }
});

module.exports = router;
