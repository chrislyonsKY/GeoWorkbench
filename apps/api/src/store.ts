/**
 * In-memory store for plans, reviews, and artifacts.
 *
 * TODO: Replace with a durable persistence layer.
 */
import type {
  AnalysisPlan,
  ReviewArtifact,
  ExecutionJob,
  OutputArtifact,
} from "@geoworkbench/workflow-schema";

const plans = new Map<string, AnalysisPlan>();
const reviews = new Map<string, ReviewArtifact>();
const jobs = new Map<string, ExecutionJob>();
const artifacts = new Map<string, OutputArtifact>();

// Plan → Review lookup
const planToReview = new Map<string, string>();

export const planStore = {
  get: (id: string) => plans.get(id),
  set: (plan: AnalysisPlan) => { plans.set(plan.planId, plan); },
  getByReviewId: (reviewId: string) => {
    const planId = planToReview.get(reviewId);
    return planId ? plans.get(planId) : undefined;
  },
};

export const reviewStore = {
  get: (id: string) => reviews.get(id),
  set: (review: ReviewArtifact) => {
    reviews.set(review.reviewId, review);
    planToReview.set(review.reviewId, review.planId);
  },
};

export const jobStore = {
  get: (id: string) => jobs.get(id),
  set: (job: ExecutionJob) => { jobs.set(job.jobId, job); },
  update: (jobId: string, patch: Partial<ExecutionJob>) => {
    const existing = jobs.get(jobId);
    if (existing) jobs.set(jobId, { ...existing, ...patch });
  },
};

export const artifactStore = {
  get: (id: string) => artifacts.get(id),
  set: (artifact: OutputArtifact) => { artifacts.set(artifact.artifactId, artifact); },
};
