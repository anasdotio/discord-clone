import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import ApiError from '../utils/api-error.js';
import asyncHandler from '../utils/async-catch.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  const token = req.headers.cookie
    ?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('token='))
    ?.slice('token='.length);

  if (!token) {
    throw new ApiError(401, 'Unauthorized request');
  }

  let decodedToken;

  try {
    decodedToken = jwt.verify(token, config.jwtSecret);
  } catch {
    throw new ApiError(401, 'Invalid or expired access token');
  }

  req.user = decodedToken;
  next();
});

export default authenticate;
