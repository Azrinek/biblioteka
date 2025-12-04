const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

router.get('/',booksController.getAll);
router.get('/add', booksController.getAddForm);
router.post('/add', booksController.postAdd);
router.get('/edit/:id',booksController.getEditForm);
router.post('/edit/:id', booksController.postEdit);
router.get('/preview/:id', booksController.getPreview);
router.post('/delete/:id', booksController.deleteBook);


module.exports = router;