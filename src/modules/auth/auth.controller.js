const apiResult = require('../../helpers/api-result.helper');
const fbAuthMiddleware = require('./fb-auth.middleware');
const authMiddleware = require('./auth.middleware');
const AuthService = require('./auth.service');

const authController = require('express').Router();

// Signup using Firebase ID token (existing flow)
authController.post('/signup', fbAuthMiddleware, async (req, res, next) => {
  try {
    const authService = new AuthService();
    var result = await authService.signup(req.user.id, req.body);
    return res.json(apiResult('Signup successfully', result));
  } catch (error) {
    next(error);
  }
});
 
authController.post('/signin', fbAuthMiddleware, async (req, res, next) => {
  try {
    const authService = new AuthService();
    var result = await authService.signin(req.user.id, req.body);
    return res.json(apiResult('Signin successfully', result));
  } catch (error) {
    next(error);
  }
});

authController.post('/signout', authMiddleware, async (req, res, next) => {
  try {
    const authService = new AuthService();
    var result = await authService.signout(req.user.id, req.body);
    return res.json(apiResult('Signout successfully', result));
  } catch (error) {
    next(error);
  }
});

// Signup by phone number (server-side): accepts { phoneNumber, ...data }
authController.post('/signup-phone', async (req, res, next) => {
  try {
    const { phoneNumber, ...data } = req.body || {};
    if (!phoneNumber) {
      return next(new Error('phoneNumber is required'));
    }

    const authService = new AuthService();
    const result = await authService.signupByPhone(phoneNumber, data);
    return res.json(apiResult('Signup by phone successfully', result));
  } catch (error) {
    next(error);
  }
});

module.exports = authController;
