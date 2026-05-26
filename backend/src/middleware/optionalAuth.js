export function optionalAuth(req, res, next) {
  const authHeader = String(req.headers.authorization || '').trim()
  const userIdHeader = String(req.headers['x-user-id'] || '').trim()

  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim()

    if (token.startsWith('user:')) {
      req.user = { id: token.slice(5) }
    } else {
      req.user = { id: token }
    }
  } else if (userIdHeader) {
    req.user = { id: userIdHeader }
  } else {
    req.user = null
  }

  next()
}
