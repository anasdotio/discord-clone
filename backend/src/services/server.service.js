import * as serverDao from '../dao/server.dao.js';
import ApiError from '../utils/api-error.js';

export const createServer = async (serverData) => {
  const isAlreadyExist = await serverDao.findServerByName(serverData.name);

  if (isAlreadyExist) {
    //throw new Error('Server with this name already exists');
    throw new ApiError(400, 'Server with this name already exists');
  }

  const server = await serverDao.createServer(serverData);

  if (!server) {
    throw new ApiError(500, 'Failed to create server');
  }

  return server;
};
