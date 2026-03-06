/**
 * Draft endpoint - accepts a user request and produces a review artifact.
 *
 * Delegates to the orchestration service which runs the full agent chain:
 * intent → discovery → semantics → planner → validation → review
 */
import type { Request, Response } from "express";
import { z } from "zod";
import { runDraftChain } from "../orchestration.js";

const draftRequestSchema = z.object({
  prompt: z.string().min(1),
  sessionId: z.string().optional(),
  mapContext: z
    .object({
      center: z.tuple([z.number(), z.number()]).optional(),
      zoom: z.number().optional(),
      extent: z.any().optional(),
    })
    .optional(),
});

export async function draftHandler(req: Request, res: Response) {
  try {
    const input = draftRequestSchema.parse(req.body);

    req.log.info({ prompt: input.prompt }, "running draft agent chain");

    const sessionId = input.sessionId ?? "default";
    const result = await runDraftChain(input.prompt, sessionId);

    req.log.info(
      {
        reviewId: result.review.reviewId,
        planId: result.plan.planId,
        agentTrace: result.agentTrace,
      },
      "draft chain completed",
    );

    res.json({
      success: true,
      review: result.review,
      agentTrace: result.agentTrace,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "validation_error",
        issues: error.issues,
      });
    }
    throw error;
  }
}
