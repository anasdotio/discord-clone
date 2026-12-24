import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import ApiError from '../utils/api-error.js';
import asyncHandler from '../utils/async-catch.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  if (!token) {
    throw new ApiError(401, 'Unauthorized request');
  }

  let decodedToken;
  console.log('Token to verify:', token);

  try {
    decodedToken = jwt.verify(token, config.jwtSecret);
  } catch (err) {
    console.error('Token verification error:', err);
    throw new ApiError(401, 'Invalid or expired access token');
  }

  req.user = decodedToken;
  next();
});

export default authenticate;
