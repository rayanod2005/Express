var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
/* GET OUR SERVICES page. */
router.get('/ourservices', function(req, res, next) {
  res.render('ourservices', { title: 'Our Services' });
});
/* GET CONTACT US page. */
router.get('/contactus', function(req, res, next) {
  res.render('contactus', { title: 'Contact Us' });
});

module.exports = router;
