import { Node, Edge } from 'reactflow';

// Component Types
export enum ComponentType {
  USER_QUERY = 'userQuery',
  KNOWLEDGE_BASE = 'knowledgeBase',
  LLM_ENGINE = 'llmEngine',
  OUTPUT = 'output',
}

// Node Data Interfaces
export interface BaseNodeData {
  label: string;
  type: ComponentType;
  configured: boolean;
}

export interface UserQueryNodeData extends BaseNodeData {
  type: ComponentType.USER_QUERY;
  placeholder?: string;
}

export interface KnowledgeBaseNodeData extends BaseNodeData {
  type: ComponentType.KNOWLEDGE_BASE;
  documents: UploadedDocument[];
  embeddingModel: 'gemini';
  chunkSize?: number;
  passContextToLLM: boolean;
}

export interface LLMEngineNodeData extends BaseNodeData {
  type: ComponentType.LLM_ENGINE;
  provider:  'gemini';
  model: string;
  temperature: number;
  maxTokens: number;
  customPrompt?: string;
  useWebSearch: boolean;
  webSearchProvider?: 'serpapi' | 'brave';
}

export interface OutputNodeData extends BaseNodeData {
  type: ComponentType.OUTPUT;
  displayFormat: 'chat' | 'text';
}

export type WorkflowNodeData =
   UserQueryNodeData
  | KnowledgeBaseNodeData
  | LLMEngineNodeData
  | OutputNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

// Document Interface
export interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  file:File;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  chunks?: number;
}




// Workflow Interface
export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
  isValid: boolean;
}

// Chat Interfaces
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  workflowExecutionId?: string;
}

export interface ChatSession {
  id: string;
  workflowId: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

// API Response Interfaces
export interface WorkflowExecutionResponse {
  executionId: string;
  response: string;
  context?: string[];
  metadata?: {
    provider: string;
    model: string;
    tokensUsed?: number;
    executionTime: number;
  };
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// Component Configuration
export interface ComponentConfig {
  type: ComponentType;
  icon: string;
  label: string;
  description: string;
  color: string;
  maxInstances?: number;
  requiredConnections?: {
    inputs: number;
    outputs: number;
  };
}