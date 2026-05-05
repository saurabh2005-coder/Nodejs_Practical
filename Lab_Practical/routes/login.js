const express = require('express');
const router = express.Router();
const User = require('../models/user');
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
    try {
    const user = await User.findOne({ username, password });
    if (user) {
      res.json({ message: 'Login successful' });    
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }   
    } catch (err) {
    res.status(500).json({ message: 'Server error' });
  } 
});
module.exports = router;