import mongoose, { Schema, Document } from 'mongoose';

export interface IInvoice extends Document {
  invoiceNumber: string;
  customer: mongoose.Types.ObjectId;
  type: 'GST' | 'Normal';
  items: {
    description: string;
    amount: number;
    gstRate?: number;
  }[];
  subtotal: number;
  taxTotal: number;
  total: number;
  date: Date;
  createdBy: mongoose.Types.ObjectId;
}

const InvoiceSchema: Schema = new Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    type: { type: String, enum: ['GST', 'Normal'], required: true },
    items: [
      {
        description: { type: String, required: true },
        amount: { type: Number, required: true },
        gstRate: { type: Number, default: 0 },
      }
    ],
    subtotal: { type: Number, required: true },
    taxTotal: { type: Number, required: true },
    total: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

InvoiceSchema.pre('validate', function(next) {
  if (!this.invoiceNumber) {
    this.invoiceNumber = 'INV-' + Math.floor(10000 + Math.random() * 90000).toString();
  }
  next();
});

export default mongoose.model<IInvoice>('Invoice', InvoiceSchema);
