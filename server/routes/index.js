const express = require('express');
const router = express.Router();

// Example route
router.get('/posts', (req, res) => {
    res.json([{ id: 1, content: 'Post 1' }, { id: 2, content: 'Post 2' }]);
});

module.exports = router;