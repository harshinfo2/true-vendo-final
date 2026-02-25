import { Schema, model, Types } from 'mongoose';

const productSchema = new Schema(
  {
    shopId: { type: Types.ObjectId, ref: 'Shop', required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, min: 0 },
    images: [{ type: String }],
    category: { type: String, required: true },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Product = model('Product', productSchema);
