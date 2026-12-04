import Book from "./book.js"
import { useRef, useState } from 'react';
import { useNavigate } from "react-router-dom";

export default function Main(props) {
  const [filteredBooks, setFilteredBooks] = useState(props.books)
  const navigate = useNavigate()

  const searchTitle = useRef();

  const filterBooks = () => {
    var searchTerm = searchTitle.current.value
    if (searchTerm) {
      setFilteredBooks(props.books.filter(book => book.title.toLowerCase() === searchTerm.toLowerCase()))
    } else {
      setFilteredBooks(props.books)
    }
  }

  const handleGetBook = (book) => {
    props.handleGetBook(book)
    navigate("/book")
  }

  return (
    <div id="main">
      {props.readingList ? <h1>My Reading List</h1> : <h1>All Books</h1>}
      <div class="search-container">
        <input id="title-search" ref={searchTitle} placeholder="Enter a title" />
        <button class="filter-button" onClick={filterBooks}>Click here to filter results</button>
      </div>
      <div class="book-list">
        {filteredBooks.map((book) => (
          <div onClick={() => handleGetBook(book)}>
            <Book {... { book }} />
          </div>
        ))}
      </div>
    </div >
  )
}