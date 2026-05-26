import crypto from 'crypto'

export function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(String(password), salt, 100000, 64, 'sha512').toString('hex')
}

export function createPasswordHash(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = hashPassword(password, salt)
  return { salt, hash }
}

export function verifyPassword(password, salt, expectedHash) {
  return hashPassword(password, salt) === expectedHash
}
