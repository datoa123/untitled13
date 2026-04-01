const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books = [
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
    const bookId = +req.params.id;
    const findBook = books.find(book => book.id === bookId);

    if (!findBook) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
    }
    res.status(200).json(findBook);
});

app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: "სათაური და ავტორი აუცილებელია" });
    }

    const newBook = {
        id: new Date().getTime(),
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

app.delete('/books/:id', (req, res) => {
    const bookId = +req.params.id;
    const bookIndex = books.findIndex(book => book.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა, წაშლა შეუძლებელია" });
    }

    books.splice(bookIndex, 1);

    res.status(200).json({ message: "წიგნი წარმატებით წაიშალა" });
});

app.listen(port, () => {
    console.log(`Books API უსმენს პორტს: ${port}`);
});