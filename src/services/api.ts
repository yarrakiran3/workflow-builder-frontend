import axios, { AxiosInstance } from 'axios';
import {
  Workflow,
  WorkflowExecutionResponse,
  ValidationResult,
  UploadedDocument,
  ChatMessage,
} from '@/types/workflow';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: (import.meta as any).env.VITE_API_URL || '/api',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );
  }

  // Workflow Management
  async saveWorkflow(workflow: Partial<Workflow>): Promise<Workflow> {
    // Transform frontend workflow to backend format
    const payload = {
      name: workflow.name,
      description: workflow.description || '',
      definition_json: {
        nodes: workflow.nodes || [],
        edges: workflow.edges || [],
      },
      is_active: workflow.isValid ? 'active' : 'draft',
    };

    const response = workflow.id 
      ? await this.client.put(`/workflows/${workflow.id}`, payload)
      : await this.client.post('/workflows', payload);

    // Transform backend response to frontend format
    return {
      id: response.data.id.toString(),
      name: response.data.name,
      description: response.data.description,
      nodes: response.data.definition_json.nodes,
      edges: response.data.definition_json.edges,
      createdAt: response.data.created_at,
      updatedAt: response.data.updated_at,
      isValid: response.data.is_active === 'active',
    };
  }

  async getWorkflow(id: string): Promise<Workflow> {
    const response = await this.client.get(`/workflows/${id}`);
    return {
      id: response.data.id.toString(),
      name: response.data.name,
      description: response.data.description,
      nodes: response.data.definition_json.nodes,
      edges: response.data.definition_json.edges,
      createdAt: response.data.created_at,
      updatedAt: response.data.updated_at,
      isValid: response.data.is_active === 'active',
    };
  }

  async listWorkflows(): Promise<Workflow[]> {
    const response = await this.client.get('/workflows');
    return response.data.map((w: any) => ({
      id: w.id.toString(),
      name: w.name,
      description: w.description,
      nodes: w.definition_json.nodes,
      edges: w.definition_json.edges,
      createdAt: w.created_at,
      updatedAt: w.updated_at,
      isValid: w.is_active === 'active',
    }));
  }

  async deleteWorkflow(id: string): Promise<void> {
    await this.client.delete(`/workflows/${id}`);
  }

  async validateWorkflow(workflow: Partial<Workflow>): Promise<ValidationResult> {
    // Client-side validation
    const errors: string[] = [];
    const warnings: string[] = [];

    const nodes = workflow.nodes || [];
    const hasUserQuery = nodes.some(n => n.data.type === 'userQuery');
    const hasLLM = nodes.some(n => n.data.type === 'llmEngine');
    const hasOutput = nodes.some(n => n.data.type === 'output');

    if (!hasUserQuery) errors.push('Workflow must have a User Query component');
    if (!hasLLM) errors.push('Workflow must have an LLM Engine component');
    if (!hasOutput) errors.push('Workflow must have an Output component');

    const unconfigured = nodes.filter(n => !n.data.configured);
    if (unconfigured.length > 0) {
      errors.push(`${unconfigured.length} component(s) not configured`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }

  // Document Management
  async uploadDocument(file: File, workflowId?: string): Promise<UploadedDocument> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.client.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
        console.log(`Upload progress: ${percentCompleted}%`);
      },
    });
    
    return {
      id: response.data.id.toString(),
      name: response.data.original_filename,
      size: response.data.file_size,
      uploadedAt: response.data.upload_date,
      file:new File([], response.data.original_filename),
      status: response.data.processing_status === 'completed' ? 'completed' : 
              response.data.processing_status === 'processing' ? 'processing' :
              response.data.processing_status === 'failed' ? 'failed' : 'uploading',
      chunks: response.data.chunk_count,
    };
  }

  async processDocument(documentId: string, chunkSize: number = 1000): Promise<void> {
    await this.client.post(`/documents/${documentId}/process`, {
      chunk_size: chunkSize,
    });
  }

  async deleteDocument(documentId: string): Promise<void> {
    await this.client.delete(`/documents/${documentId}`);
  }

  async getDocumentStatus(documentId: string): Promise<UploadedDocument> {
    const response = await this.client.get(`/documents/${documentId}/status`);
    return response.data;
  }

  // Workflow Execution
  async executeWorkflow(
    workflowId: string,
    query: string,
    chatHistory?: ChatMessage[]
  ): Promise<WorkflowExecutionResponse> {
     const response = await this.client.post(`/chat/query`, {
    workflow_id: workflowId,
    query,
    chat_history: chatHistory ?? [],
  });

    return {
      executionId: response.data.message_id?.toString() || Date.now().toString(),
      response: response.data.response,
      context: response.data.context_used ? [response.data.context_used] : undefined,
      metadata: {
        provider: response.data.llm_model || 'gemini',
        model: response.data.llm_model || 'gemini-2.5-flash',
        tokensUsed: response.data.tokens_used,
        executionTime: response.data.response_time,
      },
    };
  }

  // Chat Management
  async getChatHistory(workflowId: string): Promise<ChatMessage[]> {
    const response = await this.client.get(`/chat/history/${workflowId}`);
    console.log('Chat history response:', response.data);
    return response.data.messages
    ;
  }

  async saveChatMessage(
    workflowId: string,
    message: Omit<ChatMessage, 'id' | 'timestamp'>
  ): Promise<ChatMessage> {
    const response = await this.client.post(`/workflows/${workflowId}/messages`, {
      role: message.role,
      content: message.content,
    });
    
    return {
      id: response.data.id.toString(),
      role: message.role,
      content: message.content,
      timestamp: response.data.timestamp,
    };
  }

  async clearChatHistory(workflowId: string): Promise<void> {
    await this.client.delete(`/workflows/${workflowId}/messages`);
  }

  // Health Check
  async healthCheck(): Promise<{ status: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;