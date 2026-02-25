import bcrypt from 'bcryptjs';
import { Schema, model } from 'mongoose';
import { Role } from '../types/common';

interface UserDoc {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
  walletBalance: number;
  isActive: boolean;
  createdAt: Date;
  comparePassword: (password: string) => Promise<boolean>;
}

const userSchema = new Schema<UserDoc>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['customer', 'shop', 'rider', 'admin'], default: 'customer' },
    walletBalance: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(password: string) {
  return bcrypt.compare(password, this.password);
};

export const User = model<UserDoc>('User', userSchema);
