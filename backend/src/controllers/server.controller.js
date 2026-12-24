import * as serverService from '../services/server.service.js';
import ApiResponse from '../utils/api-response.js';

export const createServer = async (req, res) => {
  const serverData = req.body;

  const server = await serverService.createServer(serverData);

  return res.status(201).json(new ApiResponse(201, server, 'Server created successfully'));
};
