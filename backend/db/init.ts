import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(__dirname, 'trading-hub.db')
const db = new Database(dbPath)

export function initializeDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      address TEXT UNIQUE NOT NULL,
      referral_code TEXT UNIQUE NOT NULL,
      referred_by TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Rewards table
  db.exec(`
    CREATE TABLE IF NOT EXISTS rewards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_address TEXT NOT NULL,
      amount REAL NOT NULL,
      type TEXT NOT NULL,
      tx_hash TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_address) REFERENCES users(address)
    )
  `)

  // Referrals table
  db.exec(`
    CREATE TABLE IF NOT EXISTS referrals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      referrer_address TEXT NOT NULL,
      referred_address TEXT NOT NULL,
      bonus_earned REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (referrer_address) REFERENCES users(address),
      FOREIGN KEY (referred_address) REFERENCES users(address)
    )
  `)

  console.log('✅ Database initialized')
}

export default db