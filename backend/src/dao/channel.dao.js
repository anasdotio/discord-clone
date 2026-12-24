import channelModel from '../models/channel.model.js';

export const createChannel = async (channelData) => {
  return await channelModel.create(channelData);
};

export const getChannelById = async (channelId) => {
  return await channelModel.findById(channelId);
};

export const getChannelByName = async (channelName) => {
  return await channelModel.findOne({ name: channelName });
};
