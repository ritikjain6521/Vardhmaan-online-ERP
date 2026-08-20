import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  client?: string;
  budget?: number;
  startDate: Date;
  deadline?: Date;
  status: 'Planning' | 'Active' | 'On Hold' | 'Completed';
  teamMembers: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    client: { type: String },
    budget: { type: Number },
    startDate: { type: Date, default: Date.now },
    deadline: { type: Date },
    status: {
      type: String,
      enum: ['Planning', 'Active', 'On Hold', 'Completed'],
      default: 'Planning',
    },
    teamMembers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', ProjectSchema);
