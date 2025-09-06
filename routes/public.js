const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')

// Get countdown data
router.get('/countdown', async (req, res) => {
  try {
    // Mock data - in production, this would come from database
    const countdownData = {
      days: 0,
      hours: 23,
      minutes: 45,
      seconds: 30
    }

    res.json({ success: true, data: countdownData })
  } catch (error) {
    console.error('Get countdown error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Get winners
router.get('/winners', async (req, res) => {
  try {
    // Mock data - in production, this would come from database
    const winners = [
      { id: 1, name: 'Ahmad Ali', amount: 'Rs. 10,000', ticket: 'T-001234' },
      { id: 2, name: 'Sara Khan', amount: 'Rs. 5,000', ticket: 'T-001235' },
      { id: 3, name: 'Muhammad Hassan', amount: 'Rs. 2,500', ticket: 'T-001236' },
      { id: 4, name: 'Fatima Sheikh', amount: 'Rs. 1,000', ticket: 'T-001237' },
      { id: 5, name: 'Ali Raza', amount: 'Rs. 500', ticket: 'T-001238' }
    ]

    res.json({ success: true, data: winners })
  } catch (error) {
    console.error('Get winners error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Get bank information
router.get('/bank-info', async (req, res) => {
  try {
    const bankInfo = {
      bankName: 'Allied Bank Limited',
      accountTitle: 'RS 50 Games',
      accountNumber: '1234567890123456',
      iban: 'PK36ABPA0000001234567890',
      branchCode: '1234',
      phone: '+92 300 1234567'
    }

    res.json({ success: true, data: bankInfo })
  } catch (error) {
    console.error('Get bank info error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Submit ticket purchase
router.post('/purchase', [
  body('name').notEmpty().withMessage('Name is required'),
  body('phone').isMobilePhone().withMessage('Valid phone number is required'),
  body('tickets').isInt({ min: 1, max: 10 }).withMessage('Tickets must be between 1-10'),
  body('amount').isInt({ min: 50 }).withMessage('Amount must be at least Rs. 50')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { name, phone, tickets, amount } = req.body
    
    // In production, save to database
    const purchase = {
      id: Date.now(),
      name,
      phone,
      tickets,
      amount,
      status: 'pending',
      createdAt: new Date()
    }
    
    console.log('New purchase:', purchase)
    
    res.json({ 
      success: true, 
      message: 'Purchase request submitted successfully',
      data: purchase 
    })
  } catch (error) {
    console.error('Purchase submission error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// Get game statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      totalTicketsSold: 2500,
      totalWinners: 150,
      totalPrizeMoney: 500000,
      nextDrawIn: '23:45:30'
    }

    res.json({ success: true, data: stats })
  } catch (error) {
    console.error('Get stats error:', error)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router
