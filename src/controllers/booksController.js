const booksModel = require('../models/booksModels');


async function getAll(req, res) {
    const { status = 'all', title = '' } = req.query;
    const books = await booksModel.getAllBooks(status, title);
    res.render('pages/index',{
        books,
        status: status || 'all',
        titleFilter: title
    });
}

function getAddForm(req,res){
    res.render('pages/add');
}

async function postAdd(req, res) {
    const {title, author, content, status, year} = req.body;
    await booksModel.addBook(title, author, content, status, year);
    res.redirect('/');
}

async function getEditForm(req,res) {
    const book = await booksModel.getBookById(req.params.id);
    res.render('pages/edit',{book});
}

async function postEdit(req,res) {
    const {title, author, content, status, year} = req.body;
    await booksModel.updateBook(req.params.id, title, author, content, status, year);
    res.redirect('/');
}

async function deleteBook(req,res) {
    await booksModel.deleteBook(req.params.id);
    res.redirect('/');
}

async function getPreview(req,res) {
    const book = await booksModel.getBookById(req.params.id);
    if(!book){
        return res.status(404).render('pages/preview',{book: null});
    }
    res.render('pages/preview',{book});
}

module.exports = {getAll, getAddForm, postAdd, getEditForm, postEdit, deleteBook, getPreview};