import * as channelService from '../services/channel.service.js';
import asyncHandler from '../utils/async-catch.js';

export const createChannel = asyncHandler(async (req, res) => {
  const channelData = req.body;

  const channel = await channelService.createChannel(channelData);
  res.status(201).json(channel);
});
