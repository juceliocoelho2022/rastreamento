const jwt = require('jsonwebtoken');
const { HttpError } = require('./errorHandler');

const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'tbe_token';

function signToken(user) {
  return jwt.sign({ sub: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === 'true',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME);
}

// Attaches req.user if a valid token cookie is present, but never blocks the request.
function attachUser(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      req.user = { id: payload.sub, name: payload.name, email: payload.email };
    } catch {
      // invalid/expired token: treat as anonymous
    }
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return next(new HttpError(401, 'Não autenticado'));
  }
  next();
}

module.exports = { signToken, setAuthCookie, clearAuthCookie, attachUser, requireAuth, COOKIE_NAME };
