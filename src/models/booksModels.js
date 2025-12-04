const {ObjectId} = require('mongodb');
const {getDB} = require('../data/connection');

async function getAllBooks(status, title) {
    const db = getDB();
    const query = {};
    if (status && status !== 'all') {
        query.status = status;
    }
    if (title && title.trim()) {
        query.title = { $regex: title.trim(), $options: 'i' };
    }
    return await db.collection('books').find(query).sort({ createdAt: -1 }).toArray();
}

async function getBookById(id) {
    const db = getDB();
    return await db.collection('books').findOne({_id: new ObjectId(id)});
}

async function addBook(title, author, content, status, year) {
    const db = getDB();
    await db.collection('books').insertOne({title,author ,content, status, year, createdAt: new Date() });
}

async function updateBook(id,title, author, content, status, year) {
    const db = getDB();
    await db.collection("books").updateOne({_id:new ObjectId(id)},{$set:{title, author, content,status, year}});
}

async function deleteBook(id) {
    const db = getDB();
    await db.collection("books").deleteOne({_id:new ObjectId(id)});
}

module.exports = {getAllBooks, getBookById, addBook, updateBook, deleteBook};