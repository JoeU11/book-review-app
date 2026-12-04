import axios from "axios"
import { useEffect, useState } from "react"

export default function Book(props) {
  const [image, setImage] = useState()
  const [rating, setRating] = useState()
  const [reviews, setReviews] = useState([])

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

  const getReviews = () => {
    console.log("retrieving reviews for " + props.book.title)
    axios.get(`http://localhost:3009/reviews/${props.book.title}`).then(response => {
      console.log(response.data)
      setReviews(response.data)
    }).catch(error => {
      console.log(error)
    })
  }

  useEffect(getImage, [])
  useEffect(getRating, [])
  useEffect(getReviews, [])

  return (
    <div class="book-page-container">
      <div class="book-page-book-details">
        <img src={image} class="book-page-cover" />
        <div class="book-info">
          <h1 class="book-page-title">{props.book.title}</h1>
          <p class="book-page-author">by {props.book.name}</p>
          <p class="book-page-rating">Rating: {rating}/5</p>
        </div>
      </div>

      <div class="reviews">
        <h2>Reviews</h2>
        {reviews.map((review) => (
          <div class="review" key={review.id}>
            <p class="review-rating">5/5</p>
            <p>{review.review}</p>
          </div>
        ))}
      </div>
    </div>
  )
}