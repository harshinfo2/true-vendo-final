import { Schema, model, Types } from 'mongoose';

const orderSchema = new Schema(
  {
    customerId: { type: Types.ObjectId, ref: 'User', required: true },
    shopId: { type: Types.ObjectId, ref: 'Shop', required: true },
    riderId: { type: Types.ObjectId, ref: 'User' },
    items: [
      {
        productId: { type: Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
      }
    ],
    totalAmount: { type: Number, required: true },
    deliveryCharge: { type: Number, default: 0 },
    platformCommission: { type: Number, default: 0 },
    paymentMethod: { type: String, enum: ['COD', 'ONLINE'], required: true },
    paymentStatus: { type: String, enum: ['PENDING', 'PAID', 'FAILED'], default: 'PENDING' },
    orderStatus: {
      type: String,
      enum: ['PLACED', 'ACCEPTED', 'PICKED', 'DELIVERED', 'CANCELLED'],
      default: 'PLACED'
    },
    deliveryLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    }
  },
  { timestamps: true }
);

export const Order = model('Order', orderSchema);
