import mongoose, { Schema, Document, Model } from 'mongoose';

export type ClientStatus = 'approved' | 'pending' | 'closed';

export interface IRemark {
  text: string;
  createdAt: Date;
}

export interface IClient extends Document {
  name: string;
  mobileNumber: string;
  status: ClientStatus;
  remarks: IRemark[];
  adminId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const RemarkSchema: Schema = new Schema({
  text: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ClientSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['approved', 'pending', 'closed'],
      default: 'pending',
    },
    remarks: [RemarkSchema],
    adminId: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Client: Model<IClient> =
  mongoose.models.Client || mongoose.model<IClient>('Client', ClientSchema);

export default Client;
