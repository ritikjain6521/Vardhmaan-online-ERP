import mongoose, { Schema, Document } from 'mongoose';

export interface ICustomer extends Document {
  customerId: string;
  name: string;
  mobileNumber: string;
  whatsappNumber?: string;
  email?: string;
  address: string;
  aadhaarNumber?: string;
  panNumber?: string;
  samagraId?: string;
  familyId?: string;
  dob?: Date;
  gender: 'Male' | 'Female' | 'Other';
  documents: string[]; // array of URLs
  customerNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema: Schema = new Schema(
  {
    customerId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    whatsappNumber: { type: String },
    email: { type: String },
    address: { type: String, required: true },
    aadhaarNumber: { type: String },
    panNumber: { type: String },
    samagraId: { type: String },
    familyId: { type: String },
    dob: { type: Date },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    documents: [{ type: String }],
    customerNotes: { type: String },
  },
  { timestamps: true }
);

// Auto-increment or generate Customer ID before validation
CustomerSchema.pre('validate', function(next) {
  if (!this.customerId) {
    this.customerId = 'CUST-' + Math.floor(100000 + Math.random() * 900000).toString();
  }
  next();
});

export default mongoose.model<ICustomer>('Customer', CustomerSchema);
