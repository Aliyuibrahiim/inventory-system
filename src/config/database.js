import mongoose from 'mongoose'
import config from './config.js'
import Logger from '../utils/logger.js'

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.mongoUri)
        Logger.info(`MongoDB connected: ${conn.connection.host}`)
    } catch (err) {
        Logger.error(`MongoDB connection error: ${err.message}`)
        process.exit(1)
    }
}

export default connectDB