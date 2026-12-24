import mongoose from 'mongoose';

const channelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a channel name'],
      trim: true,
    },
    server: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Server',
      required: [true, 'Please provide a server'],
    },
    type: {
      type: String,
      enum: ['text', 'voice'],
      default: 'text',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Channel', channelSchema);
