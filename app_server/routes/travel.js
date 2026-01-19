var express = require('express');
var router = express.Router();
const cntrlTravel = require('../controllers/travel');

/* GET travel page. */
router.get('/', cntrlTravel.travel);

module.exports = router;