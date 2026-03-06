/**
 * Review endpoint - retrieves a previously created review artifact.
 */
import type { Request, Response } from "express";
import { reviewStore } from "../store.js";

export async function getReviewHandler(req: Request, res: Response) {
  const { reviewId } = req.params;

  if (!reviewId) {
    return res.status(400).json({ error: "missing_review_id" });
  }

  req.log.info({ reviewId }, "fetching review");

  const review = reviewStore.get(reviewId);

  if (!review) {
    return res.status(404).json({
      error: "not_found",
      message: "Review not found",
    });
  }

  res.json({
    success: true,
    review,
  });
}
