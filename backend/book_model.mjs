import * as queries from './database_setup.mjs'
import axios from 'axios'

// Get Books
async function handleGetBooks(request, response) {
  const books = queries.getBooks.all();
  response.json(books)
}

export { handleGetBooks }