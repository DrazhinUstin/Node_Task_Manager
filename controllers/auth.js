const { User } = require('../models/user');
const CustomError = require('../lib/custom-error');

async function register(req, res, next) {
  try {
    const user = await User.create(req.body);

    const token = user.signJWT();

    res.status(201).json({ token, user: { id: user._id, username: user.username } });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email.trim() || !password.trim()) {
      throw new CustomError('Invalid credentials!', 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new CustomError('Invalid credentials!', 400);
    }

    const match = await user.comparePassword(password);

    if (!match) {
      throw new CustomError('Invalid credentials!', 400);
    }

    const token = user.signJWT();

    res.status(200).json({ token, user: { id: user._id, username: user.username } });
  } catch (error) {
    next(error);
  }
}

async function getUser(req, res, next) {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      throw new CustomError('User not found!', 404);
    }

    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const { username, email, password } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      throw new CustomError('User not found!', 404);
    }

    Object.assign(user, { username, email, ...(password ? { password } : {}) });

    const updatedUser = await user.save();

    const token = updatedUser.signJWT();

    res.status(200).json({ user: { id: updatedUser._id, username: updatedUser.username }, token });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, getUser, updateUser };
