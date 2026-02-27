/**
 * The entry point / main server file
 * @param {}
 * @returns {}
 * @description Server setup. Everything starts here.
 * @modifiedDate 2026/1/12
 */
import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import connectDB from './database.js'

connectDB() // Connects to MongoDB

const app = express()

app.use(cors()) // Allows cross-origin requests (from frontend)
app.use(express.json()) // Parses JSON request bodies

app.use('/api/auth', authRouter) // Mounts auth routes under /api/auth

app.listen(process.env.PORT, ()=> {
  console.log(`Server is running on port ${process.env.PORT}`)
})
