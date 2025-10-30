import { create } from 'zustand';
import { 
  Connection, 
  Edge, 
  EdgeChange, 
  Node, 
  NodeChange, 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges 
} from 'reactflow';
import { WorkflowNode, WorkflowEdge, WorkflowNodeData, ComponentType } from '@/types/workflow';

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNode: WorkflowNode | null;
  workflowName: string;
  isWorkflowValid: boolean;
  
  // Actions
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: ComponentType, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  selectNode: (node: WorkflowNode | null) => void;
  setWorkflowName: (name: string) => void;
  validateWorkflow: () => boolean;
  clearWorkflow: () => void;
}

const createNodeData = (type: ComponentType): WorkflowNodeData => {
  const baseData = {
    label: type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1').trim(),
    type,
    configured: false,
  };

  switch (type) {
    case ComponentType.USER_QUERY:
      return {
        ...baseData,
        placeholder: 'Enter your question...',
      } as any;
    case ComponentType.KNOWLEDGE_BASE:
      return {
        ...baseData,
        documents: [],
        embeddingModel: 'openai',
        chunkSize: 500,
        passContextToLLM: true,
      } as any;
    case ComponentType.LLM_ENGINE:
      return {
        ...baseData,
        provider: 'openai',
        model: 'gpt-4',
        temperature: 0.7,
        maxTokens: 2000,
        useWebSearch: false,
      } as any;
    case ComponentType.OUTPUT:
      return {
        ...baseData,
        displayFormat: 'chat',
        configured: true,
      } as any;
    default:
      return baseData as any;
  }
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  workflowName: 'Untitled Workflow',
  isWorkflowValid: false,

  setNodes: (nodes) => set({ nodes }),
  
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge({ ...connection, animated: true }, get().edges),
    });
  },

  addNode: (type, position) => {
    const newNode: WorkflowNode = {
      id: `${type}-${Date.now()}`,
      type: 'default',
      position,
      data: createNodeData(type),
    };

    set({
      nodes: [...get().nodes, newNode],
    });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } as WorkflowNodeData };
        }
        return node;
      }),
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
      selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
    });
  },

  selectNode: (node) => set({ selectedNode: node }),

  setWorkflowName: (name) => set({ workflowName: name }),

  validateWorkflow: () => {
    const { nodes, edges } = get();
    
    // Check if we have at least one of each required component
    const hasUserQuery = nodes.some((n) => n.data.type === ComponentType.USER_QUERY);
    const hasLLM = nodes.some((n) => n.data.type === ComponentType.LLM_ENGINE);
    const hasOutput = nodes.some((n) => n.data.type === ComponentType.OUTPUT);
    
    // Check if all nodes are configured
    const allConfigured = nodes.every((n) => n.data.configured);
    
    // Check if there's a valid path from UserQuery to Output
    const hasValidPath = edges.length > 0;
    
    const isValid = hasUserQuery && hasLLM && hasOutput && allConfigured && hasValidPath;
    
    set({ isWorkflowValid: isValid });
    return isValid;
  },

  clearWorkflow: () => {
    set({
      nodes: [],
      edges: [],
      selectedNode: null,
      workflowName: 'Untitled Workflow',
      isWorkflowValid: false,
    });
  },
}));