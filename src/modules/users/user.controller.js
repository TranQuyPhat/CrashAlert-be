const apiResult = require('../../helpers/api-result.helper');
const authMiddleware = require('../auth/auth.middleware');
const UserService = require('./user.service');

const userController = require('express').Router();
userController.post('/', async (req, res, next) => {
  try {
    const userService = new UserService();
    const result = await userService.createUser(req.body);
    return res.status(201).json(apiResult('Create user successfully', result));
  } catch (error) {
    next(error);
  }
});
userController.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const userService = new UserService();

    const result = await userService.getUserInfo(req.user.id);
    req.user = result;
    return res.json(apiResult('Get user information successfully', result));
  } catch (error) {
    next(error);
  }
});

userController.put('/me', authMiddleware, async (req, res, next) => {
  try {
    const userService = new UserService();

    const result = await userService.updateUserInfo(req.user.id, req.body);
    req.user = result;
    return res.json(apiResult('Update user information successfully', result));
  } catch (error) {
    next(error);
  }
});

module.exports = userController;
