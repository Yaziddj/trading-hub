import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import db, { initializeDatabase } from '../db/init'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Initialize database
initializeDatabase()

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// GET all rewards for a user
app.get('/api/rewards/:address', (req, res) => {
  try {
    const { address } = req.params
    const rewards = db.prepare('SELECT * FROM rewards WHERE user_address = ? ORDER BY created_at DESC').all(address)
    res.json({ rewards })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rewards' })
  }
})

// POST new reward
app.post('/api/rewards', (req, res) => {
  try {
    const { user_address, amount, type, tx_hash } = req.body
    const result = db.prepare('INSERT INTO rewards (user_address, amount, type, tx_hash) VALUES (?, ?, ?, ?)').run(user_address, amount, type, tx_hash)
    res.json({ id: result.lastInsertRowid, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Failed to add reward' })
  }
})

// GET referral info
app.get('/api/referrals/:address', (req, res) => {
  try {
    const { address } = req.params
    const referrals = db.prepare('SELECT * FROM referrals WHERE referrer_address = ? ORDER BY created_at DESC').all(address)
    res.json({ referrals })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch referrals' })
  }
})

// POST create user
app.post('/api/users', (req, res) => {
  try {
    const { address, referral_code } = req.body
    const result = db.prepare('INSERT INTO users (address, referral_code) VALUES (?, ?)').run(address, referral_code)
    res.json({ id: result.lastInsertRowid, success: true })
  } catch (error) {
    res.status(500).json({ error: 'User already exists or invalid data' })
  }
})

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`)
})