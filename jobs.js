const express = require('express');
const Job = require('../models/Job');

const router = express.Router();

console.log("Job model loaded:", Job);

// 🔹 Fetch jobs by department
router.get('/:department', async (req, res) => {
  try {
    const dept = req.params.department;
    const jobs = await Job.find({ department: dept });
    res.json(jobs);
  } catch (err) {
    console.error('Error fetching jobs:', err.message);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// 🔹 Add new job with duplicate detection
router.post('/add', async (req, res) => {
  try {
    const { title, company, location } = req.body;

    // Check for existing job with same title, company, and location
    const existingJob = await Job.findOne({
      title: new RegExp(`^${title}$`, 'i'),
      company: new RegExp(`^${company}$`, 'i'),
      location: new RegExp(`^${location}$`, 'i')
    });

    if (existingJob) {
      return res.status(409).json({ message: 'Duplicate job detected. Skipped saving.' });
    }

    const newJob = new Job(req.body);
    await newJob.save();
    res.json({ message: 'Job added successfully' });
  } catch (err) {
    console.error('Error adding job:', err.message);
    res.status(500).json({ error: 'Failed to add job' });
  }
});

// 🔹 Smart search route (updated)
router.get('/search', async (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  console.log('Search query:', query);

  try {
    const jobs = await Job.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { department: { $regex: query, $options: 'i' } },
        { skills: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    });

    res.json(jobs);
  } catch (err) {
    console.error('Search error:', err.message);
    res.status(500).json({ error: 'Search failed' });
  }
});


// ✅ Export all routes at the end
module.exports = router;




