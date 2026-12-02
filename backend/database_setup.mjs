import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('app.db');

db.exec('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, password TEXT NOT NULL)');
db.exec('CREATE TABLE IF NOT EXISTS authors (id INTEGER PRIMARY KEY, name TEXT NOT NULL)');
db.exec('CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author INT REFERENCES authors(id), image_url TEXT)')

db.prepare('INSERT INTO users (id, name, password) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING').run(1, 'Alice', "1234");
db.prepare('INSERT INTO authors (id, name) VALUES (?, ?) ON CONFLICT(id) DO NOTHING').run(1, 'Brandon Sanderson');
db.prepare('INSERT INTO authors (id, name) VALUES (?, ?) ON CONFLICT(id) DO NOTHING').run(2, 'Pierce Brown');
db.prepare('INSERT INTO books (id, title, author, image_url) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING').run(1, 'Mistborn', 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmjLXgmZQXzvUPzbTxS1hvc-U-h_7-O9KD8CSNKsfd1TEcXuu92Hvv9CIjRaSVrGimGemkjS__rpkIoy1J9fW6TWliJcofIoYoBBzHD-8OrA&s=10');
db.prepare('INSERT INTO books (id, title, author, image_url) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING').run(2, 'Warbreaker', 1, 'https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Warbreaker_cover.jpg/250px-Warbreaker_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail');
db.prepare('INSERT INTO books (id, title, author, image_url) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING').run(3, 'Red Rising', 2, 'https://thumb.wikimedia.org/wikipedia/en/thumb/9/9b/Red_Rising_%282014%29.jpg/250px-Red_Rising_%282014%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail');
db.prepare('INSERT INTO books (id, title, author, image_url) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING').run(4, 'Oathbringer', 1, 'https://uploads.coppermind.net/thumb/Oathbringer_US_Hardcover.jpg/1200px-Oathbringer_US_Hardcover.jpg');

const findUser = db.prepare('SELECT id, name, password FROM users WHERE name = ?');
const getBooks = db.prepare('SELECT books.id, books.title, books.author, authors.name, books.image_url FROM books INNER JOIN authors ON books.author = authors.id');

export { db, findUser, getBooks }