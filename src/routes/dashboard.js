const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/dashboard', authMiddleware, async (req, res) => {
  try {
    // Get user stats (mocked for now)
    const stats = {
      activeUsers: 1248,
      monthlyGrowth: '+12%',
      projects: 84,
      uptime: '98%'
    };

    res.json({
      success: true,
      data: {
        user: req.user,
        stats,
        features: ['analytics', 'integrations', 'collaboration', 'security']
      }
    });
  } catch (err) {
    console.error('Dashboard error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/projects', authMiddleware, async (req, res) => {
  try {
    // Mock project data
    const projects = [
      { id: 1, name: 'Project Alpha', status: 'active', progress: 75 },
      { id: 2, name: 'Project Beta', status: 'active', progress: 45 },
      { id: 3, name: 'Project Gamma', status: 'pending', progress: 0 }
    ];
    
    res.json({ success: true, data: projects });
  } catch (err) {
    console.error('Projects error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
