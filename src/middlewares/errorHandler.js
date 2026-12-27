import Logger from '../utils/logger.js'

const errorHandler = (err, req, res, _next) => {
    Logger.error(err.message)
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500

    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
    })
}

export default errorHandler