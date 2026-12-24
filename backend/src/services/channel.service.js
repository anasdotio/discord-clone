import * as channelDao from '../dao/channel.dao.js';
import ApiError from '../utils/apiError.js';

export const createChannel = async (channelData) => {
  const isChannelExist = await channelDao.getChannelByName(channelData.name);

  if (isChannelExist) {
    throw new ApiError(400, 'Channel with this name already exists');
  }
  const channel = await channelDao.createChannel(channelData);

  if (!channel) {
    throw new ApiError(500, 'Failed to create channel');
  }

  return channel;
};
