/**
 * routes/auth.js
 *
 * Endpoints:
 *   POST /api/auth/register          — create account + set cookie
 *   POST /api/auth/verify-email      — verify OTP for legacy unverified accounts
 *   POST /api/auth/resend-otp        — resend verification OTP for legacy accounts
 *   POST /api/auth/login             — login (must be verified) + set cookie
 *   POST /api/auth/logout            — clear JWT cookie
 *   GET  /api/auth/me                — get current user (protected)
 */
const express = require('express');

// Middlewares
const auth                        = require('../middleware/auth');
const { authLimiter, otpLimiter } = require('../middleware/rateLimiter');

// Controllers — file is at src/controller/auth.js
const {
  register,
  verifyEmail,
  resendOtp,
  login,
  me,
  logout,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} = require('../controller/auth');

const router = express.Router();

// ─── Routes ──────────────────────────────────────────────────────────────────

/** POST /api/auth/register — create account and sign in */
router.post('/register',     authLimiter, register);

/** POST /api/auth/verify-email — verify OTP for legacy unverified accounts */
router.post('/verify-email', authLimiter, verifyEmail);

/** POST /api/auth/resend-otp — resend verification OTP for legacy accounts */
router.post('/resend-otp',   otpLimiter,  resendOtp);

/** POST /api/auth/login — authenticate + issue cookie */
router.post('/login',        authLimiter, login);

/** POST /api/auth/forgot-password — check if registered + send reset OTP */
router.post('/forgot-password', otpLimiter, forgotPassword);

/** POST /api/auth/verify-reset-otp — verify the reset OTP (step 2) */
router.post('/verify-reset-otp', authLimiter, verifyResetOtp);

/** POST /api/auth/reset-password — set new password (step 3, requires valid OTP) */
router.post('/reset-password', authLimiter, resetPassword);

/** POST /api/auth/logout — clear JWT cookie */
router.post('/logout',       logout);

/** GET /api/auth/me — get current user (requires valid cookie) */
router.get('/me',            auth, me);

module.exports = router;
