import dotenv from 'dotenv'

dotenv.config()

const config = {
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    api: process.env.API_PREFIX || '/api/v1',
}

export default config