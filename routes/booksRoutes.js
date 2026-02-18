const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

router.get('/search', booksController.searchLocalBooks);
router.post('/add', booksController.addBook);
router.get('/external-search', booksController.searchExternalBooks);
module.exports = router;