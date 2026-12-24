import mongoose from 'mongoose';

const serverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a server name'],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please provide an owner'],
    },
  },
  { timestamps: true }
);

const Server = mongoose.model('Server', serverSchema);
export default Server;
