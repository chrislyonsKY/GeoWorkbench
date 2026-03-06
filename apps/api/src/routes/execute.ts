/**
 * Execution endpoint - runs an approved plan.
 *
 * Requires a reviewId that maps to a previously approved plan.
 * Follows the review-before-run guardrail.
 */
import type { Request, Response } from "express";
import { z } from "zod";
import { reviewStore } from "../store.js";
import { runExecuteChain } from "../orchestration.js";

const executeRequestSchema = z.object({
  reviewId: z.string().min(1),
  sessionId: z.string().optional(),
});

export async function executeHandler(req: Request, res: Response) {
  try {
    const input = executeRequestSchema.parse(req.body);

    req.log.info({ reviewId: input.reviewId }, "executing approved plan");

    // Guardrail: review must exist (review-before-run)
    const review = reviewStore.get(input.reviewId);
    if (!review) {
      return res.status(404).json({
        error: "review_not_found",
        message: "No review artifact found. A plan must be drafted and reviewed before execution.",
      });
    }

    const sessionId = input.sessionId ?? "default";
    const result = await runExecuteChain(input.reviewId, sessionId);

    req.log.info(
      {
        jobId: result.job.jobId,
        artifactId: result.artifact.artifactId,
        status: result.job.status,
        agentTrace: result.agentTrace,
      },
      "execution completed",
    );

    res.json({
      success: true,
      job: result.job,
      artifact: result.artifact,
      agentTrace: result.agentTrace,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "validation_error",
        issues: error.issues,
      });
    }
    if (error instanceof Error && error.message.includes("No plan found")) {
      return res.status(404).json({
        error: "plan_not_found",
        message: error.message,
      });
    }
    throw error;
  }
}
