import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema({
  supervisor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true, index: true },
  schedule: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule', required: true, index: true },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed', index: true },
}, { timestamps: true })

bookingSchema.index({ schedule: 1, status: 1 }, { unique: true, partialFilterExpression: { status: 'confirmed' } })

export const Booking = mongoose.model('Booking', bookingSchema)
