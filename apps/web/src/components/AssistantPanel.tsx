/**
 * Assistant panel for natural language input and conversation.
 * 
 * Responsibilities:
 * - Accept user prompts
 * - Display conversation history
 * - Show loading states during plan generation
 * - Handle follow-up interactions
 */
import { useState } from "react";
import type { ReviewArtifact } from "@geoworkbench/workflow-schema";

interface AssistantPanelProps {
  onDraft: (prompt: string) => Promise<ReviewArtifact>;
  sessionId: string;
}

export function AssistantPanel({ onDraft, sessionId }: AssistantPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userMessage = prompt.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setPrompt("");
    setLoading(true);

    try {
      const review = await onDraft(userMessage);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Created analysis plan with ${review.orderedOperations.length} operations. Please review before execution.`,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#fff",
        borderRight: "1px solid #ccc",
      }}
    >
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid #ccc",
          fontWeight: "bold",
        }}
      >
        Assistant
      </div>
      
      <div
        style={{
          flex: 1,
          padding: "1rem",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {messages.length === 0 && (
          <div style={{ color: "#666", fontStyle: "italic" }}>
            Ask me to analyze spatial data...
          </div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              padding: "0.75rem",
              borderRadius: "4px",
              background: msg.role === "user" ? "#e3f2fd" : "#f5f5f5",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "0.85rem", marginBottom: "0.25rem" }}>
              {msg.role === "user" ? "You" : "Assistant"}
            </div>
            <div>{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div style={{ color: "#666", fontStyle: "italic" }}>
            Generating plan...
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          padding: "1rem",
          borderTop: "1px solid #ccc",
          display: "flex",
          gap: "0.5rem",
        }}
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your analysis..."
          disabled={loading}
          style={{
            flex: 1,
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          type="submit"
          disabled={!prompt.trim() || loading}
          style={{
            padding: "0.5rem 1rem",
            background: "#0079c1",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: !prompt.trim() || loading ? 0.5 : 1,
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
