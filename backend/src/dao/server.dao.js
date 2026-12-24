import serverModel from '../models/server.model.js';

export const createServer = async (serverData) => {
  return serverModel.create(serverData);
};

export const getServerById = async (id) => {
  return serverModel.findById(id);
};
