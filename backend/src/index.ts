import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Routes placeholder
app.get('/api/rewards', (req, res) => {
  res.json({ message: 'Rewards endpoint - coming soon' })
})

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`)
})