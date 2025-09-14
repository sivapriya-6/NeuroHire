const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const Job = require('../models/Job'); // Make sure this path is correct

const router = express.Router();

router.get('/careerjet/save', async (req, res) => {
  try {
    const response = await axios.get('https://www.careerjet.co.in/ai-engineer-jobs');
    const $ = cheerio.load(response.data);
    const jobs = [];

    $('.job').each((i, el) => {
      const title = $(el).find('.title').text().trim();
      const company = $(el).find('.company').text().trim();
      const location = $(el).find('.locations').text().trim();
      const description = $(el).find('.description').text().trim();

      if (title && company) {
        jobs.push({
          title,
          company,
          location,
          department: 'CSE', // You can auto-tag or make this dynamic later
          skills: ['AI', 'ML'], // Add default or extracted skills
          description
        });
      }
    });

    // Save to MongoDB
    await Job.insertMany(jobs);
    res.json({ message: 'Scraped jobs saved to database', count: jobs.length });
  } catch (err) {
    console.error('Error saving jobs:', err.message);
    res.status(500).json({ error: 'Failed to save jobs from Careerjet' });
  }
});

module.exports = router;




