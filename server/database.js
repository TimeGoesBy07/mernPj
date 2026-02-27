/**
 * Database connection
 * @param {}
 * @returns {}
 * @description Database connection
 * @modifiedDate 2026/1/12
 */
import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      'mongodb+srv://db_first_user:17112001Bk@cluster0.sn0zacp.mongodb.net/?appName=Cluster0'
    )
    console.log(`Database is connected ${conn.connection.host}`)
  } catch (error) {
    console.log(error);
  }
}

export default connectDB