import { Schema, model, Types } from 'mongoose';

const riderSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true, unique: true },
    vehicleType: { type: String, required: true },
    isOnline: { type: Boolean, default: false },
    currentLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    },
    totalEarnings: { type: Number, default: 0 }
  },
  { timestamps: true }
);
riderSchema.index({ currentLocation: '2dsphere' });

export const Rider = model('Rider', riderSchema);
