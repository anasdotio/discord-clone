import asyncHandler from '../utils/async-catch.js';
import apiResponse from '../utils/api-response.js';
import { registerUser, loginUser, getCurrentUser } from '../services/auth.service.js';

const setCookie = (res, token) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };

  res.cookie('token', token, cookieOptions);
};

export const getMe = asyncHandler(async (req, res) => {
  const result = await getCurrentUser(req.user.id);

  return res.status(200).json(
    apiResponse({
      statusCode: 200,
      data: result,
      message: 'Current user retrieved successfully',
    })
  );
});

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);

  setCookie(res, result.token);
  return res.status(201).json(
    apiResponse({
      statusCode: 201,
      data: result,
      message: 'User registered successfully',
    })
  );
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body);
  setCookie(res, result.token);

  return res.status(200).json(
    apiResponse({
      statusCode: 200,
      data: result,
      message: 'Login successful',
    })
  );
});

export default { register, login, getMe };
