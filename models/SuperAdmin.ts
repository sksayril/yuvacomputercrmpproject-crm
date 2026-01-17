import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISuperAdmin extends Document {
  email: string;
  password: string;
  name: string;
  role: 'superadmin';
  createdAt: Date;
  updatedAt: Date;
}

const SuperAdminSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'superadmin',
      immutable: true,
    },
  },
  {
    timestamps: true,
  }
);

const SuperAdmin: Model<ISuperAdmin> =
  mongoose.models.SuperAdmin || mongoose.model<ISuperAdmin>('SuperAdmin', SuperAdminSchema);

export default SuperAdmin;
