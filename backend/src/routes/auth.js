import { Router } from 'express'
import User from '../models/userModel.js'
import { createPasswordHash, verifyPassword } from '../utils/password.js'
import { createUser as createLocalUser, findUserByEmail } from '../storage/devStore.js'
import { isUsingFallbackStorage } from '../config/storageMode.js'

const router = Router()

function createUserToken(userId) {
  return `user:${userId}`
}

router.get('/test', (req, res) => {
  res.json({ status: 'ok', message: 'Backend auth API reachable' })
})

router.post('/register', async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: 'Name, email, mobile, and password are required' })
    }

    const normalizedEmail = email.toLowerCase().trim()
    const existingUser = isUsingFallbackStorage()
      ? await findUserByEmail(normalizedEmail)
      : await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' })
    }

    const { salt, hash } = createPasswordHash(password)
    const userPayload = {
      name: name.trim(),
      email: normalizedEmail,
      mobile: mobile.trim(),
      passwordHash: hash,
      passwordSalt: salt,
    }

    const savedUser = isUsingFallbackStorage()
      ? await createLocalUser(userPayload)
      : await new User(userPayload).save()

    const userId = savedUser.id || savedUser._id
    const token = createUserToken(userId)

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: userId,
        name: savedUser.name,
        email: savedUser.email,
        mobile: savedUser.mobile,
      },
    })
  } catch (error) {
    console.error('Register error:', error)
    return res.status(500).json({ message: 'Failed to register user' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const normalizedEmail = email.toLowerCase().trim()
    const user = isUsingFallbackStorage()
      ? await findUserByEmail(normalizedEmail)
      : await User.findOne({ email: normalizedEmail })

    const passwordMatches = isUsingFallbackStorage()
      ? verifyPassword(password, user?.passwordSalt, user?.passwordHash)
      : user?.verifyPassword(password)

    if (!user || !passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const userId = user.id || user._id
    const token = createUserToken(userId)
    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: userId,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    return res.status(500).json({ message: 'Failed to login' })
  }
})

export default router
