import { Schema, model, Types } from 'mongoose';

const shopSchema = new Schema(
  {
    ownerId: { type: Types.ObjectId, ref: 'User', required: true },
    shopName: { type: String, required: true },
    address: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    category: { type: String, required: true },
    isApproved: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    commissionRate: { type: Number, default: 10 }
  },
  { timestamps: true }
);
shopSchema.index({ location: '2dsphere' });

export const Shop = model('Shop', shopSchema);
