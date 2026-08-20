import mongoose, { Schema, Document } from 'mongoose';

export interface IBorrow extends Document {
  customer: mongoose.Types.ObjectId;
  amount: number;
  status: 'Pending' | 'Received';
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BorrowSchema: Schema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Received'], default: 'Pending' },
    remarks: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IBorrow>('Borrow', BorrowSchema);
