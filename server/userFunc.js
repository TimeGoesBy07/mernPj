/**
 * User model
 * @param {}
 * @returns {}
 * @description Define data types & fields for user model.
 * @modifiedDate 2026/1/12
 */
import User from "./models/user.js"
import bcrypt from 'bcrypt'
import connectDB from './database.js'

const userRegister = async () => {
  connectDB()

  try {
    const hashPassword = await bcrypt.hash("admin", 10)
    const newUser = new User({
      name: "admin",
      email: "admin@hmail.com",
      password: hashPassword,
      role: "admin"
    })
    await newUser.save()
  } catch (error) {
    console.log(error)
  }
}

userRegister();