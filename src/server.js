import app from './app.js'
import config from './config/config.js'
import Logger from './utils/logger.js'
import connectDB from './config/database.js'

const startServer = async () => {
    await connectDB()
    app.listen(config.port, () => {
        Logger.info(`Server running on port ${config.port}`)
    })
}

startServer()