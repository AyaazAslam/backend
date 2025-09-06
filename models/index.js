const mongoose = require('mongoose')

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  tickets: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket'
  }],
  totalSpent: {
    type: Number,
    default: 0
  },
  totalWinnings: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Ticket Schema
const ticketSchema = new mongoose.Schema({
  ticketNumber: {
    type: String,
    required: true,
    unique: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  drawDate: {
    type: Date,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 50
  },
  status: {
    type: String,
    enum: ['active', 'won', 'lost', 'expired'],
    default: 'active'
  },
  isWinner: {
    type: Boolean,
    default: false
  },
  prizeAmount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

// Winner Schema
const winnerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ticket: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket',
    required: true
  },
  prizeAmount: {
    type: Number,
    required: true
  },
  drawDate: {
    type: Date,
    required: true
  },
  image: {
    type: String,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'cancelled'],
    default: 'pending'
  }
}, {
  timestamps: true
})

// Draw Schema
const drawSchema = new mongoose.Schema({
  drawNumber: {
    type: String,
    required: true,
    unique: true
  },
  drawDate: {
    type: Date,
    required: true
  },
  totalTickets: {
    type: Number,
    default: 0
  },
  totalRevenue: {
    type: Number,
    default: 0
  },
  winners: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Winner'
  }],
  status: {
    type: String,
    enum: ['upcoming', 'active', 'completed'],
    default: 'upcoming'
  }
}, {
  timestamps: true
})

// Settings Schema
const settingsSchema = new mongoose.Schema({
  ticketPrice: {
    type: Number,
    default: 50
  },
  maxTicketsPerUser: {
    type: Number,
    default: 10
  },
  drawInterval: {
    type: Number,
    default: 24 // hours
  },
  bankInfo: {
    bankName: String,
    accountTitle: String,
    accountNumber: String,
    iban: String,
    branchCode: String
  },
  contactInfo: {
    phone: String,
    email: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Create models
const User = mongoose.model('User', userSchema)
const Ticket = mongoose.model('Ticket', ticketSchema)
const Winner = mongoose.model('Winner', winnerSchema)
const Draw = mongoose.model('Draw', drawSchema)
const Settings = mongoose.model('Settings', settingsSchema)

module.exports = {
  User,
  Ticket,
  Winner,
  Draw,
  Settings
}
