import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IInterview extends Document {
  organizationId: Types.ObjectId;
  candidateId: Types.ObjectId;
  jobId: Types.ObjectId;
  title: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  scheduledAt: Date;
  duration: number;
  scheduledBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const interviewSchema = new Schema<IInterview>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    candidateId: { type: Schema.Types.ObjectId, ref: 'Candidate', required: true },
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    title: { type: String, required: true },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'no_show'],
      default: 'scheduled',
    },
    scheduledAt: { type: Date, required: true },
    duration: { type: Number, default: 60 },
    scheduledBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

interviewSchema.index({ organizationId: 1, scheduledAt: 1 });

export const Interview = mongoose.model<IInterview>('Interview', interviewSchema);
