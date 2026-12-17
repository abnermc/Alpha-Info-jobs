import cors from 'cors'

const DEFAULT_ORIGINS = [
  'http://localhost:1234',
  'http://localhost:5173',
  'https://info-jobs.vercel.app',
]

function getAcceptedOrigins() {
  const envOrigins = (process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return [...new Set([...DEFAULT_ORIGINS, ...envOrigins])]
}

export const corsMiddleware = ({ acceptedOrigins = getAcceptedOrigins() } = {}) => {
  return cors({
    origin: (origin, callback) => {
      if (!origin || acceptedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Origin not allowed'))
    },
  })
}
