import serverModel from '../models/server.model.js';

export const createServer = async (serverData) => {
  return serverModel.create(serverData);
};

export const findServerByName = async (name) => {
  return serverModel.findOne({ name });
};

export const getServerById = async (id) => {
  return serverModel.findById(id);
};
