import mongoose, { Document, Schema, Types } from 'mongoose';

const STAGES = ['applied', 'screened', 'assessment', 'interview', 'offer', 'joined', 'rejected'] as const;
export type PipelineStage = (typeof STAGES)[number];

export interface IApplication {
  jobId: Types.ObjectId;
  currentStage: PipelineStage;
  status: 'active' | 'on_hold' | 'rejected' | 'hired';
  matchScore?: number;
  appliedAt: Date;
}

export interface ICandidate extends Document {
  organizationId: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  experienceYears: number;
  skills: string[];
  applications: IApplication[];
  isDeleted: boolean;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    currentStage: { type: String, enum: STAGES, default: 'applied' },
    status: { type: String, enum: ['active', 'on_hold', 'rejected', 'hired'], default: 'active' },
    matchScore: { type: Number },
    appliedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const candidateSchema = new Schema<ICandidate>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    experienceYears: { type: Number, default: 0 },
    skills: [String],
    applications: [applicationSchema],
    isDeleted: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

candidateSchema.index({ organizationId: 1, 'applications.currentStage': 1 });

export const Candidate = mongoose.model<ICandidate>('Candidate', candidateSchema);
