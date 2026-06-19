import '../types/express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { Organization } from '../models/Organization.model';
import { User } from '../models/User.model';
import { Job } from '../models/Job.model';
import { Candidate } from '../models/Candidate.model';
import { Interview } from '../models/Interview.model';
import { Assessment } from '../models/Assessment.model';
import { ActivityLog } from '../models/ActivityLog.model';

dotenv.config();

const STAGES = ['applied', 'screened', 'assessment', 'interview', 'offer', 'joined'] as const;
const FIRST_NAMES = ['John', 'Sarah', 'Mike', 'Lisa', 'David', 'Emma', 'James', 'Olivia', 'Daniel', 'Sophia'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const SKILLS = ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Java', 'SQL', 'GraphQL', 'Docker', 'Kubernetes'];
const JOB_TITLES = [
  'Senior React Developer',
  'Product Manager',
  'DevOps Engineer',
  'UX Designer',
  'Data Analyst',
  'Backend Engineer',
  'QA Engineer',
  'Technical Lead',
  'HR Specialist',
  'Sales Executive',
];

const random = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

async function seed() {
  await connectDatabase();

  const org = await Organization.findOne();
  if (!org) {
    console.error('No organization found. Register a user first.');
    process.exit(1);
  }

  const admin = await User.findOne({ organizationId: org._id, role: 'admin' });
  if (!admin) {
    console.error('No admin user found.');
    process.exit(1);
  }

  const orgId = org._id;
  const userId = admin._id;

  // Clear existing demo data for this org
  await Promise.all([
    Job.deleteMany({ organizationId: orgId }),
    Candidate.deleteMany({ organizationId: orgId }),
    Interview.deleteMany({ organizationId: orgId }),
    Assessment.deleteMany({ organizationId: orgId }),
    ActivityLog.deleteMany({ organizationId: orgId, action: { $ne: 'user.registered' } }),
  ]);

  // Create jobs
  const jobs = await Job.insertMany(
    JOB_TITLES.map((title, i) => ({
      organizationId: orgId,
      title,
      description: `We are hiring a talented ${title} to join our growing team.`,
      department: ['Engineering', 'Product', 'Design', 'Data', 'Operations'][i % 5],
      status: i < 6 ? 'published' : i < 8 ? 'draft' : 'closed',
      applicantCount: 0,
      skills: [{ name: random(SKILLS), required: true }, { name: random(SKILLS), required: false }],
      publishedAt: i < 6 ? new Date(Date.now() - randomInt(1, 60) * 86400000) : undefined,
      createdBy: userId,
    }))
  );

  // Create candidates with pipeline stages
  const candidates = [];
  for (let i = 0; i < 50; i++) {
    const firstName = random(FIRST_NAMES);
    const lastName = random(LAST_NAMES);
    const job = random(jobs);
    const stage = random([...STAGES]);
    const numSkills = randomInt(2, 5);

    candidates.push({
      organizationId: orgId,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
      experienceYears: randomInt(1, 12),
      skills: Array.from({ length: numSkills }, () => random(SKILLS)),
      applications: [
        {
          jobId: job._id,
          currentStage: stage,
          status: stage === 'joined' ? 'hired' : 'active',
          matchScore: randomInt(40, 98),
          appliedAt: new Date(Date.now() - randomInt(1, 90) * 86400000),
        },
      ],
      createdBy: userId,
    });
  }

  const insertedCandidates = await Candidate.insertMany(candidates);

  // Update job applicant counts
  for (const job of jobs) {
    const count = insertedCandidates.filter((c) =>
      c.applications.some((a) => String(a.jobId) === String(job._id))
    ).length;
    await Job.findByIdAndUpdate(job._id, { applicantCount: count });
  }

  // Create interviews (upcoming this week)
  const interviewData = insertedCandidates.slice(0, 15).map((c, i) => ({
    organizationId: orgId,
    candidateId: c._id,
    jobId: c.applications[0].jobId,
    title: `Interview Round ${(i % 3) + 1}`,
    status: 'scheduled' as const,
    scheduledAt: new Date(Date.now() + randomInt(0, 6) * 86400000 + randomInt(9, 17) * 3600000),
    duration: 60,
    scheduledBy: userId,
  }));
  await Interview.insertMany(interviewData);

  // Create assessments
  const assessmentData = insertedCandidates.slice(15, 35).map((c) => ({
    organizationId: orgId,
    candidateId: c._id,
    jobId: c.applications[0].jobId,
    title: 'Technical Screening',
    status: random(['pending', 'in_progress', 'completed'] as const),
    totalScore: randomInt(50, 98),
    maxScore: 100,
    passThreshold: 70,
    passed: Math.random() > 0.3,
    assignedBy: userId,
  }));
  await Assessment.insertMany(assessmentData);

  // Activity logs
  const activities = [
    { action: 'user.login', entityType: 'user' },
    { action: 'candidate.created', entityType: 'candidate' },
    { action: 'job.published', entityType: 'job' },
    { action: 'interview.scheduled', entityType: 'interview' },
    { action: 'assessment.completed', entityType: 'assessment' },
  ];

  await ActivityLog.insertMany(
    Array.from({ length: 20 }, (_, i) => ({
      organizationId: orgId,
      userId,
      action: random(activities).action,
      entityType: random(activities).entityType,
      metadata: { index: i },
      createdAt: new Date(Date.now() - randomInt(0, 72) * 3600000),
    }))
  );

  console.log('Seed complete!');
  console.log(`  Jobs: ${jobs.length}`);
  console.log(`  Candidates: ${insertedCandidates.length}`);
  console.log(`  Interviews: ${interviewData.length}`);
  console.log(`  Assessments: ${assessmentData.length}`);

  await disconnectDatabase();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
