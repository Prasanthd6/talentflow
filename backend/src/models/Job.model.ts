import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IJob extends Document {
  organizationId: Types.ObjectId;
  title: string;
  description: string;
  department?: string;
  status: 'draft' | 'published' | 'closed' | 'archived';
  applicantCount: number;
  skills: { name: string; required: boolean }[];
  isDeleted: boolean;
  publishedAt?: Date;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    department: { type: String },
    status: {
      type: String,
      enum: ['draft', 'published', 'closed', 'archived'],
      default: 'draft',
    },
    applicantCount: { type: Number, default: 0 },
    skills: [{ name: String, required: Boolean }],
    isDeleted: { type: Boolean, default: false },
    publishedAt: { type: Date },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

jobSchema.index({ organizationId: 1, status: 1 });

export const Job = mongoose.model<IJob>('Job', jobSchema);
