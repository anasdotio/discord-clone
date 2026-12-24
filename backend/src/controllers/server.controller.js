import * as serverService from '../services/server.service.js';
import apiResponse from '../utils/api-response.js';
import asyncHandler from '../utils/async-catch.js';

export const createServer = asyncHandler(async (req, res) => {
  const serverData = {
    ...req.body,
    owner: req.user.id,
  };

  console.log('req.user.id:', req.user);
  console.log('serverData:', serverData);

  const server = await serverService.createServer(serverData);

  return res.status(201).json(new apiResponse(201, server, 'Server created successfully'));
});
