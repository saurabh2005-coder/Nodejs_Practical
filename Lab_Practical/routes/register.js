const express = require('express');
const router = express.Router();
router.post('register',(req,res)=>{
     const { username, password } = req.body;
        try {
        const user = await User.findOne({ username, password });
        if (user) {
          res.json({ message: 'Already Registered' }); 
        } else {
          res.json({ message: 'Registration successful' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
module.exports = router;