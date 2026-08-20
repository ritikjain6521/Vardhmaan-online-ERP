import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  shopOwner: string;
  contactNumber: string;
  socialMediaUrl: string;
  logoUrl: string;
}

const SettingsSchema: Schema = new Schema(
  {
    shopOwner: { type: String, default: '' },
    contactNumber: { type: String, default: '' },
    socialMediaUrl: { type: String, default: '' },
    logoUrl: { type: String, default: '/logo.jpg' }, // Defaulting to the existing logo
  },
  { timestamps: true }
);

export default mongoose.model<ISettings>('Settings', SettingsSchema);
