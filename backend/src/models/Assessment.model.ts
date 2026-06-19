import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IAssessment extends Document {
  organizationId: Types.ObjectId;
  candidateId: Types.ObjectId;
  jobId: Types.ObjectId;
  title: string;
  status: 'pending' | 'in_progress' | 'completed' | 'expired';
  totalScore?: number;
  maxScore: number;
  passThreshold: number;
  passed?: boolean;
  assignedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const assessmentSchema = new Schema<IAssessment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    candidateId: { type: Schema.Types.ObjectId, ref: 'Candidate', required: true },
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    title: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'expired'],
      default: 'pending',
    },
    totalScore: { type: Number },
    maxScore: { type: Number, default: 100 },
    passThreshold: { type: Number, default: 70 },
    passed: { type: Boolean },
    assignedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

assessmentSchema.index({ organizationId: 1, status: 1 });

export const Assessment = mongoose.model<IAssessment>('Assessment', assessmentSchema);
