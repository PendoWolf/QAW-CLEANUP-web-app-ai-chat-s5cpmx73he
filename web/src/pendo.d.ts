// The Pendo agent snippet adds `window.pendo` at runtime. It may be missing (for
// example before the snippet loads), so callers use optional chaining.
type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent: (eventType: PendoAgentEventType, metadata: PendoAgentMetadata) => void;
  };
}
