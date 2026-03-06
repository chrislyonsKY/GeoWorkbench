/**
 * GeoWorkbench main application component.
 * 
 * Layout:
 * - Left: Assistant panel for natural language input
 * - Center: ArcGIS map host
 * - Right: Review panel for plan inspection and approval
 */
import { useState, useEffect } from "react";
import { MapHost } from "./components/MapHost";
import { AssistantPanel } from "./components/AssistantPanel";
import { ReviewPanel } from "./components/ReviewPanel";
import type { ReviewArtifact } from "@geoworkbench/workflow-schema";

const API_BASE_URL = "http://localhost:3010";

export function App(): JSX.Element {
  const [sessionId, setSessionId] = useState<string>("");
  const [currentReview, setCurrentReview] = useState<ReviewArtifact | null>(null);

  // Initialize session
  useEffect(() => {
    async function initSession() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/sessions`, {
          method: "POST",
        });
        const data = await response.json();
        if (data.success && data.session) {
          setSessionId(data.session.sessionId);
        }
      } catch (error) {
        console.error("Failed to initialize session:", error);
      }
    }
    initSession();
  }, []);

  const handleDraft = async (prompt: string): Promise<ReviewArtifact> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/draft`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        sessionId,
      }),
    });

    if (!response.ok) {
      throw new Error(`Draft request failed: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.success && data.review) {
      setCurrentReview(data.review);
      return data.review;
    }

    throw new Error("Invalid response from draft endpoint");
  };

  const handleApprove = (planId: string) => {
    // TODO: Implement execution endpoint call
    console.log("Approving plan:", planId);
    alert("Execution not yet implemented. Plan ID: " + planId);
  };

  const handleRevise = (planId: string) => {
    // TODO: Implement revision flow
    console.log("Revising plan:", planId);
    alert("Revision flow not yet implemented. Plan ID: " + planId);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "350px 1fr 400px",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <AssistantPanel onDraft={handleDraft} sessionId={sessionId} />
      <MapHost />
      <ReviewPanel
        review={currentReview}
        onApprove={handleApprove}
        onRevise={handleRevise}
      />
    </div>
  );
}

