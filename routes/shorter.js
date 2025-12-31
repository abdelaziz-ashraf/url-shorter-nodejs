const router = require('express').Router();
const { shorten, redirect } = require('../controllers/ShorterController');

router.post('/shorten', shorten);
router.get('/:shortUrl', redirect);

module.exports = router;