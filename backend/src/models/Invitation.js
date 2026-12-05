import mongoose from 'mongoose'

const invitationSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true, index: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  role: { type: String, required: true, enum: ['Admin', 'Supervisor', 'Student'] },
  invitedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tokenHash: { type: String, required: true, unique: true, select: false },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
}, { timestamps: true })

export const Invitation = mongoose.model('Invitation', invitationSchema)
