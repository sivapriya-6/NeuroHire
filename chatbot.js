const express = require('express');
const router = express.Router();

// Simple chatbot logic
router.post('/ask', (req, res) => {
  const question = req.body.question?.toLowerCase() || '';
  let answer = "Sorry, I don't understand.";

  if (question.includes("resume")) {
    answer = "Upload your resume as PDF in the Apply section.";
  } else if (question.includes("job")) {
    answer = "Jobs are filtered by department and skills. Try CSE or ECE!";
  } else if (question.includes("hello")) {
    answer = "Hi! I'm NeuroBot. Ask me anything about jobs or resumes.";
  }

  res.json({ answer });
});

module.exports = router;
