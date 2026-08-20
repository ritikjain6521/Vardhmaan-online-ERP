import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceApplication extends Document {
  applicationId: string;
  customer: mongoose.Types.ObjectId;
  serviceType:
    | 'Aadhaar New'
    | 'Aadhaar Update'
    | 'PAN Card'
    | 'Passport'
    | 'Driving Licence'
    | 'Voter ID'
    | 'Income Certificate'
    | 'Caste Certificate'
    | 'Domicile Certificate'
    | 'Birth Certificate'
    | 'Death Certificate'
    | 'PMAY'
    | 'PM Kisan'
    | 'Ayushman Card'
    | 'Ration Card'
    | 'AEPS'
    | 'DMT'
    | 'Recharge'
    | 'Photocopy'
    | 'Hindi/English Typing'
    | 'Govt Vacancy Application Form'
    | 'WhatsApp Printout'
    | 'Web Development'
    | 'AI Automation'
    | 'Other';
  status: 'Received' | 'Processing' | 'Submitted' | 'Approved' | 'Rejected' | 'Delivered';
  charges: number;
  govFees?: number;
  paymentMode: 'Cash' | 'Online' | 'Wallet';
  documentsReceived: string[];
  referenceNumber?: string;
  remarks?: string;
  receivedDate: Date;
  deliveredDate?: Date;
  assignedTo?: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceApplicationSchema: Schema = new Schema(
  {
    applicationId: { type: String, unique: true },
    customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    serviceType: {
      type: String,
      enum: [
        'Aadhaar New', 'Aadhaar Update', 'PAN Card', 'Passport', 'Driving Licence',
        'Voter ID', 'Income Certificate', 'Caste Certificate', 'Domicile Certificate',
        'Birth Certificate', 'Death Certificate', 'PMAY', 'PM Kisan', 'Ayushman Card',
        'Ration Card', 'AEPS', 'DMT', 'Recharge', 'Photocopy', 'Hindi/English Typing',
        'Govt Vacancy Application Form', 'WhatsApp Printout', 'Web Development', 'AI Automation', 'Other',
      ],
      required: true,
    },
    status: {
      type: String,
      enum: ['Received', 'Processing', 'Submitted', 'Approved', 'Rejected', 'Delivered'],
      default: 'Received',
    },
    charges: { type: Number, required: true, default: 0 },
    govFees: { type: Number, default: 0 },
    paymentMode: { type: String, enum: ['Cash', 'Online', 'Wallet'], required: true },
    documentsReceived: [{ type: String }],
    referenceNumber: { type: String },
    remarks: { type: String },
    receivedDate: { type: Date, default: Date.now },
    deliveredDate: { type: Date },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

ServiceApplicationSchema.pre('validate', function (next) {
  if (!this.applicationId) {
    this.applicationId = 'SVC-' + Math.floor(100000 + Math.random() * 900000).toString();
  }
  next();
});

export default mongoose.model<IServiceApplication>('ServiceApplication', ServiceApplicationSchema);
