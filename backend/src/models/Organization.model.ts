import mongoose, { Document, Schema } from 'mongoose';
import { DEFAULT_HIRING_STAGES } from '../types/enums';

export interface IOrganization extends Document {
  name: string;
  slug: string;
  logo?: string;
  industry?: string;
  size?: string;
  settings: {
    timezone: string;
    defaultCurrency: string;
    hiringStages: string[];
  };
  subscription: {
    plan: string;
    status: string;
    expiresAt?: Date;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const organizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    logo: { type: String },
    industry: { type: String },
    size: { type: String },
    settings: {
      timezone: { type: String, default: 'UTC' },
      defaultCurrency: { type: String, default: 'USD' },
      hiringStages: { type: [String], default: [...DEFAULT_HIRING_STAGES] },
    },
    subscription: {
      plan: { type: String, default: 'free' },
      status: { type: String, default: 'active' },
      expiresAt: { type: Date },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Organization = mongoose.model<IOrganization>('Organization', organizationSchema);
