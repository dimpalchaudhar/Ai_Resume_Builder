import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: String, trim: true, index: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
)

resumeSchema.index({ userId: 1, createdAt: -1 })

resumeSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
})

const Resume = mongoose.models.Resume || mongoose.model('Resume', resumeSchema)
export default Resume
