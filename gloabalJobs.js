const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const Job = require('../models/Job');

const router = express.Router();

router.get('/global-fetch', async (req, res) => {
  try {
    const response = await axios.get('https://weworkremotely.com/remote-jobs/search?term=developer');
    const $ = cheerio.load(response.data);
    const jobs = [];

    $('.jobs li').each((i, el) => {
      const title = $(el).find('span.title').text().trim();
      const company = $(el).find('span.company').text().trim();
      const location = $(el).find('span.region').text().trim() || 'Remote';
      const description = $(el).find('span.company').next().text().trim();

      if (title && company) {
        jobs.push({
          title,
          company,
          location,
          department: 'Global',
          skills: ['Remote', 'International'],
          description
        });
      }
    });

    await Job.insertMany(jobs);
    res.json({ message: 'Global jobs saved', count: jobs.length });
  } catch (err) {
    console.error('Global fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch global jobs' });
  }
});

module.exports = router;
