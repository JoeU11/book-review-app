import axios from "axios"
import { useEffect, useState } from "react"

export default function Book(props) {
  const [image, setImage] = useState("")
  const [rating, setRating] = useState("")

  const getImage = () => {
    console.log("retrieving image for " + props.book.title)
    axios.get(`http://localhost:3007/images/${props.book.title}`).then(response => {
      console.log(response.data)
      setImage(response.data.url)
    }).catch(error => {
      console.log(error)
    })
  }

  const getRating = () => {
    console.log("retrieving rating for " + props.book.title)
    axios.get(`http://localhost:3010/ratings/${props.book.title}`).then(response => {
      console.log(response.data)
      setRating(response.data.rating.toString())
    }).catch(error => {
      console.log(error)
    })
  }

  useEffect(getImage, [])
  useEffect(getRating, [])

  return (
    <div class="book-card">
      <div class="book-cover">
        <img src={image} />
      </div>
      <div class="book-title">
        <h2>{props.book.title}, {props.book.name}</h2>
      </div>
      <div class="book-rating">
        {rating}/5
      </div>
    </div>
  )
}