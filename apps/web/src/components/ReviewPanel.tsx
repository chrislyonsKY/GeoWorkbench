/**
 * Review panel for inspecting and approving analysis plans.
 * 
 * Displays:
 * - Selected datasets
 * - Ordered operations
 * - Assumptions
 * - Warnings
 * - Expected output
 * - Execution strategy
 * 
 * Supports:
 * - Approval to execute
 * - Revision requests
 * - Plan export
 */
import type { ReviewArtifact } from "@geoworkbench/workflow-schema";

interface ReviewPanelProps {
  review: ReviewArtifact | null;
  onApprove?: (planId: string) => void;
  onRevise?: (planId: string) => void;
}

export function ReviewPanel({ review, onApprove, onRevise }: ReviewPanelProps) {
  if (!review) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          color: "#666",
          fontStyle: "italic",
        }}
      >
        No plan to review yet
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100%",
        overflowY: "auto",
        background: "#fff",
        borderLeft: "1px solid #ccc",
      }}
    >
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid #ccc",
          fontWeight: "bold",
        }}
      >
        Plan Review
      </div>

      <div style={{ padding: "1rem" }}>
        {/* Datasets */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Datasets</h3>
          {review.datasets.map((ds, idx) => (
            <div
              key={idx}
              style={{
                padding: "0.5rem",
                background: "#f5f5f5",
                borderRadius: "4px",
                marginBottom: "0.5rem",
              }}
            >
              <div style={{ fontWeight: "bold" }}>{ds.title}</div>
              <div style={{ fontSize: "0.85rem", color: "#666" }}>
                {ds.type} • {(ds.confidence * 100).toFixed(0)}% confidence
              </div>
            </div>
          ))}
        </section>

        {/* Operations */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Operations</h3>
          {review.orderedOperations.map((op) => (
            <div
              key={op.step}
              style={{
                padding: "0.5rem",
                background: "#e3f2fd",
                borderRadius: "4px",
                marginBottom: "0.5rem",
              }}
            >
              <div style={{ fontWeight: "bold" }}>
                {op.step}. {op.operation}
              </div>
              <div style={{ fontSize: "0.85rem" }}>{op.description}</div>
            </div>
          ))}
        </section>

        {/* Assumptions */}
        {review.assumptions.length > 0 && (
          <section style={{ marginBottom: "1.5rem" }}>
            <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Assumptions</h3>
            {review.assumptions.map((assumption, idx) => (
              <div
                key={idx}
                style={{
                  padding: "0.5rem",
                  background: "#fff3e0",
                  borderRadius: "4px",
                  marginBottom: "0.5rem",
                }}
              >
                <div style={{ fontWeight: "bold" }}>{assumption.label}</div>
                <div style={{ fontSize: "0.85rem" }}>{assumption.description}</div>
              </div>
            ))}
          </section>
        )}

        {/* Warnings */}
        {review.warnings.length > 0 && (
          <section style={{ marginBottom: "1.5rem" }}>
            <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Warnings</h3>
            {review.warnings.map((warning, idx) => (
              <div
                key={idx}
                style={{
                  padding: "0.5rem",
                  background: "#ffebee",
                  borderRadius: "4px",
                  marginBottom: "0.5rem",
                  fontSize: "0.85rem",
                }}
              >
                {warning}
              </div>
            ))}
          </section>
        )}

        {/* Output */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Expected Output</h3>
          <div
            style={{
              padding: "0.5rem",
              background: "#f5f5f5",
              borderRadius: "4px",
            }}
          >
            <div style={{ fontWeight: "bold" }}>{review.outputName}</div>
            <div style={{ fontSize: "0.85rem", color: "#666" }}>
              {review.expectedOutputType}
            </div>
          </div>
        </section>

        {/* Execution Summary */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Execution</h3>
          <div style={{ fontSize: "0.9rem", color: "#666" }}>
            {review.executionSummary}
          </div>
        </section>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => onApprove?.(review.planId)}
            style={{
              flex: 1,
              padding: "0.75rem",
              background: "#0079c1",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Approve & Execute
          </button>
          {review.canRevise && (
            <button
              onClick={() => onRevise?.(review.planId)}
              style={{
                padding: "0.75rem 1rem",
                background: "#fff",
                color: "#0079c1",
                border: "1px solid #0079c1",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Revise
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
