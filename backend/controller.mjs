import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as userModel from './user_model.mjs';
import * as bookModel from './book_model.mjs';
import cors from 'cors'


const app = express();
app.use(express.json())
app.use(cors({ origin: 'http://localhost:3000' }));

const PORT = process.env.PORT;

// app.get("/test/:id", asyncHandler(handleGetUser))
app.get("/books", asyncHandler(bookModel.handleGetBooks))
app.post("/login", asyncHandler(userModel.login))

app.listen(PORT, async () => {
  // await exercises.connect(false)
  console.log(`Server listening on port ${PORT}...`);
});
