import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  transactionId: string;
  type: 'Income' | 'Expense' | 'Transfer' | 'Kiosk Settlement';
  category: string;
  amount: number;
  paymentMode: 'Cash' | 'Bank' | 'Wallet' | 'Debit' | 'Credit';
  reference?: string;
  date: Date;
  remarks?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema: Schema = new Schema(
  {
    transactionId: { type: String, required: true, unique: true },
    type: { 
      type: String, 
      enum: ['Income', 'Expense', 'Transfer', 'Kiosk Settlement'], 
      required: true 
    },
    category: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentMode: { 
      type: String, 
      enum: ['Cash', 'Bank', 'Wallet', 'Debit', 'Credit'], 
      required: true 
    },
    reference: { type: String },
    date: { type: Date, required: true, default: Date.now },
    remarks: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

TransactionSchema.pre('validate', function(next) {
  if (!this.transactionId) {
    this.transactionId = 'TXN-' + Math.floor(10000000 + Math.random() * 90000000).toString();
  }
  next();
});

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
