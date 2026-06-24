const express = require('express');
const app = express();

app.use(express.json());

//books section
const books = [
    {id:1, title: "Mice and Men", author:"John Steinbeck",publication_date:"2006-01-26",ISBN:"9780141023571"},
    {id:2, title: "The Catcher in the Rye", author:"J.D Salinger",publication_date:"2008-11-21",ISBN:"1439576645"},
    {id:3, title: "The Lord of the Flies", author:"William Goulding",publication_date:"2003-12-16",ISBN:"0399501487"},
]
// GET /books -> returns all books
app.get('/books', (req, res) => {
    res.json(books);
});
// POST /books -> creates a book
app.post('/books', (req, res) => {
    const {title,author,publication_date,ISBN} = req.body;
    if (!title||!author||!publication_date||!ISBN){
        return res.status(400).json({message: 'Missing required Fields'});
    }
    const newBook= {
        id: books.length + 1,
        title,
        author,
        publication_date,
        ISBN,
    };
    books.push(newBook);

    res.status(201).json(newBook);
});
// PUT /books -> updates a book
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;
    const book = books.find(b=>b.id===id);

    if(!book){
        return res.status(404).json({message: 'Book not Found'});
    }
    Object.assign(book,updatedData);
    res.json(book);
});
// DELETE /books -> deletes a book
app.delete('/books/:id', (req, res) => {
   
    const id = parseInt(req.params.id);
    const index = books.findIndex(b=>b.id === id);

    if(index === -1){
        return res.status(404).json({message: 'Book not found'});
    }
    books.splice(index,1);
    res.json({message:'book deleted successfully'
    });
});
//author section
const authors = [
    {id:1, name: "John Steinbeck",books:["Of Mice and Men","Grapes of Wrath","East of Eden"],bio:" A Nobel prize winner, he is called a giant of american literature."},
    {id:2, name:"J.D Salinger",books:["The Catcher in the Rye","Franny and Zooey","Nine Stories"],bio:"He Served in World War 2."},
    {id:3, name:"William Goulding",books:["Lord of the Flies","The Spire","The Inheritors"],bio:"A british playwright and poet."},
]
// GET /authors -> returns all authors
app.get('/authors', (req, res) => {
    res.json(authors);
});
// POST /authors -> creates an author
app.post('/authors', (req, res) => {
    const {name,books,bio} = req.body;
    if (!name||!books||!bio){
        return res.status(400).json({message: 'Missing required Fields'});
    }
    const newAuthor= {
        id: authors.length + 1,
        name,
        books,
        bio,
    };
    authors.push(newAuthor);

    res.status(201).json(newAuthor);
});
// PUT /authors -> updates an author
app.put('/authors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;
    const author = authors.find(b=>b.id===id);

    if(!author){
        return res.status(404).json({message: 'Author not Found'});
    }
    Object.assign(author,updatedData);
    res.json(author);
});
// DELETE /authors -> deletes an author
app.delete('/authors/:id', (req, res) => {
   
    const id = parseInt(req.params.id);
    const index = authors.findIndex(b=>b.id === id);

    if(index === -1){
        return res.status(404).json({message: 'Author not found'});
    }
    authors.splice(index,1);
    res.json({message:'Author deleted successfully'
    });
});

//User section
const users = [
    {id:1, name: "user 1",email:"user1@gmail.com",books:["Of Mice and Men","Grapes of Wrath","East of Eden"]},
    {id:2, name:"user 2",email:"user2@gmail.com",books:["The Catcher in the Rye","Franny and Zooey","Nine Stories"]},
    {id:3, name:"user 3",email:"user3@gmail.com",books:["Lord of the Flies","The Spire","The Inheritors"]},
]
// GET /users -> returns all users
app.get('/users', (req, res) => {
    res.json(users);
});
// POST /users -> creates a user
app.post('/users', (req, res) => {
    const {name,email,books} = req.body;
    if (!name||!email||!books){
        return res.status(400).json({message: 'Missing required Fields'});
    }
    const newUser= {
        id: users.length + 1,
        name,
        email,
        books,
        
    };
    users.push(newUser);

    res.status(201).json(newUser);
});
// PUT /users -> updates a user
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;
    const user = users.find(b=>b.id===id);

    if(!user){
        return res.status(404).json({message: 'User not Found'});
    }
    Object.assign(user,updatedData);
    res.json(user);
});
// DELETE /users -> deletes a user
app.delete('/users/:id', (req, res) => {
   
    const id = parseInt(req.params.id);
    const index = users.findIndex(b=>b.id === id);

    if(index === -1){
        return res.status(404).json({message: 'User not found'});
    }
    users.splice(index,1);
    res.json({message:'User deleted successfully'
    });
});
app.listen(3000,()=> {
    console.log('Server running on port 3000');
});