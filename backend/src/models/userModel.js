import mongoose from 'mongoose'
import { createPasswordHash, hashPassword } from '../utils/password.js'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    mobile: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    passwordSalt: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

userSchema.methods.verifyPassword = function (password) {
  return this.passwordHash === hashPassword(password, this.passwordSalt)
}

userSchema.statics.createPasswordHash = function (password) {
  return createPasswordHash(password)
}

const User = mongoose.models.User || mongoose.model('User', userSchema)
export default User
