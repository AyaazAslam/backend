const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { body, validationResult } = require('express-validator')

// Admin authentication middleware
const authenticateAdmin = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'No token, authorization denied' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
    req.admin = decoded
    next()
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token is not valid' })
  }
}

// Admin login
router.post('/login', [
  body('username').notEmpty().withMessage('Username is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { username, password } = req.body

    // Simple admin check (in production, this would be from database)
    if (username === 'admin' && password === 'admin123') {
      const payload = {
        admin: {
          id: 'admin-001',
          username: 'admin'
        }
      }

      jwt.sign(
        payload,
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '24h' },
        (err, token) => {
          if (err) throw err
          res.json({
            success: true,
            token,
            admin: payload.admin
          })
        }
      )
    } else {
      res.status(400).json({ success: false, message: 'Invalid credentials' })
    }
  } catch (error) {
    console.error('Admin login error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Get admin dashboard stats
router.get('/dashboard', authenticateAdmin, async (req, res) => {
  try {
    // Mock data - in production, this would come from database
    const stats = {
      totalRevenue: 125000,
      activeUsers: 1234,
      ticketsSold: 2500,
      winnersToday: 15,
      recentActivities: [
        { id: 1, action: 'New ticket purchase', user: 'Ahmad Ali', amount: 250, time: '2 minutes ago' },
        { id: 2, action: 'Winner declared', user: 'Sara Khan', amount: 5000, time: '15 minutes ago' },
        { id: 3, action: 'Payment received', user: 'Muhammad Hassan', amount: 100, time: '1 hour ago' }
      ]
    }

    res.json({ success: true, data: stats })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Update countdown
router.post('/countdown', authenticateAdmin, [
  body('days').isInt({ min: 0 }).withMessage('Days must be a non-negative integer'),
  body('hours').isInt({ min: 0, max: 23 }).withMessage('Hours must be between 0-23'),
  body('minutes').isInt({ min: 0, max: 59 }).withMessage('Minutes must be between 0-59'),
  body('seconds').isInt({ min: 0, max: 59 }).withMessage('Seconds must be between 0-59')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { days, hours, minutes, seconds } = req.body
    
    // In production, save to database
    const countdownData = { days, hours, minutes, seconds }
    
    // Emit to all connected clients
    req.app.get('io').emit('countdown-changed', countdownData)
    
    res.json({ success: true, message: 'Countdown updated', data: countdownData })
  } catch (error) {
    console.error('Countdown update error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Add winner
router.post('/winners', authenticateAdmin, [
  body('name').notEmpty().withMessage('Winner name is required'),
  body('amount').notEmpty().withMessage('Prize amount is required'),
  body('ticket').notEmpty().withMessage('Ticket number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { name, amount, ticket, image } = req.body
    
    // In production, save to database
    const winner = {
      id: Date.now(),
      name,
      amount,
      ticket,
      image,
      isActive: true,
      createdAt: new Date()
    }
    
    // Emit to all connected clients
    req.app.get('io').emit('new-winner', winner)
    
    res.json({ success: true, message: 'Winner added', data: winner })
  } catch (error) {
    console.error('Add winner error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Get winners
router.get('/winners', authenticateAdmin, async (req, res) => {
  try {
    // Mock data - in production, this would come from database
    const winners = [
      { id: 1, name: 'Ahmad Ali', amount: 'Rs. 10,000', ticket: 'T-001234', image: null, isActive: true },
      { id: 2, name: 'Sara Khan', amount: 'Rs. 5,000', ticket: 'T-001235', image: null, isActive: true },
      { id: 3, name: 'Muhammad Hassan', amount: 'Rs. 2,500', ticket: 'T-001236', image: null, isActive: true }
    ]

    res.json({ success: true, data: winners })
  } catch (error) {
    console.error('Get winners error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Update settings
router.post('/settings', authenticateAdmin, async (req, res) => {
  try {
    const settings = req.body
    
    // In production, save to database
    console.log('Settings updated:', settings)
    
    res.json({ success: true, message: 'Settings updated', data: settings })
  } catch (error) {
    console.error('Settings update error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router
