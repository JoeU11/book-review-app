import './App.css';
import axios from "axios";
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from "./components/navbar.js"
import Main from "./components/main.js"
import LoginModal from "./components/loginModal.js"
import BookPage from "./components/bookPage.js"

function App() {
  const [books, setBooks] = useState([])
  const [book, setBook] = useState()
  const [loading, setLoading] = useState(true)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loggedIn, setLoggedIn] = useState(!!localStorage.token)
  const [user, setUser] = useState(localStorage.user)

  const location = useLocation()

  const getBooks = () => {
    console.log("getting books")
    axios.get("http://localhost:3001/books").then(response => {
      console.log(response.data)
      const allBooks = response.data
      setLoading(false)
      if (location.pathname === "/reading_list") {
        setLoading(true)
        axios.get(`http://localhost:3008/listItems/${user}`).then(response => {
          console.log("getting reading list")
          console.log({ reading_list: response.data })
          const readingListBooks = allBooks.filter((book) => {
            if (response.data.some((entry) => entry.item === book.title)) return true
            else return false
          })
          console.log({ readingListBooks: readingListBooks })
          setBooks(readingListBooks)
          setLoading(false)
        }).catch(error => {
          console.log(error)
        })
      } else setBooks(allBooks)
    }).catch(error => {
      console.log(error)
    })
  }

  const handleClose = () => {
    setShowLoginModal(false)
  }

  const login = (name, password) => {
    console.log("logging in")
    var loginParams = { "name": name, "password": password }
    axios.post("http://localhost:3001/login", loginParams).then(response => {
      axios.defaults.headers.common["Authorization"] = "Bearer " + response.data.token;
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", name);
      setShowLoginModal(false)
      setLoggedIn(true)
      setUser(name)
    }).catch(error => {
      console.log(error)
    })

  }

  const handleLogOut = () => {
    localStorage.removeItem('token')
    localStorage.removeItem("user");
    setLoggedIn(false)
  }

  const handleGetBook = (book) => {
    setBook(book)
  }

  useEffect(getBooks, [])
  useEffect(() => {
    console.log("Books state updated:", books);
  }, [books]);

  if (loading) return (
    <p>loading books</p>
  )
  else return (
    <div className="App">
      <Navbar {...{ setShowLoginModal, loggedIn, handleLogOut, user }} />
      <LoginModal show={showLoginModal} onClose={handleClose} login={login} />
      <Routes>
        <Route path="/" element={<Main {...{ books }} handleGetBook={handleGetBook} />} />
        <Route path="/book" element={<BookPage {...{ book }} />} />
        <Route path="/reading_list" element={<Main {...{ books }} readingList={true} handleGetBook={handleGetBook} />} />
      </Routes>
    </div>
  );
}

export default App;
