import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ComponentLibrary from '@/components/ComponentLibrary';
import WorkflowCanvas from '@/components/WorkflowCanvas';
import ConfigurationPanel from '@/components/ConfigurationPanel';
import Header from '@/components/Header';
import ChatModal from '@/components/ChatModal';
import { useWorkflowStore } from '@/store/workflowStore';
import apiService from '@/services/api';
import toast from 'react-hot-toast';
import { ComponentType, KnowledgeBaseNodeData } from '@/types/workflow';

const WorkflowBuilder = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [workflowId, setWorkflowId] = useState<string | undefined>(id);
  
  const { 
    nodes, 
    edges, 
    validateWorkflow, 
    workflowName, 
    setNodes, 
    setEdges, 
    setWorkflowName 
  } = useWorkflowStore();

  // Load workflow if editing existing one
  useEffect(() => {
    if (id && id !== 'new') {
      loadWorkflow(id);
    }
  }, [id]);

  const loadWorkflow = async (workflowId: string) => {
    setLoading(true);
    try {
      const workflow = await apiService.getWorkflow(workflowId);
      setNodes(workflow.nodes);
      setEdges(workflow.edges);
      setWorkflowName(workflow.name);
      setWorkflowId(workflow.id);
      toast.success('Workflow loaded');
    } catch (error) {
      console.error('Error loading workflow:', error);
      toast.error('Failed to load workflow');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveWorkflow = async () => {
    setLoading(true);
    try {

      // Upload pending documents for all KnowledgeBase nodes
    const kbNodes = nodes.filter(n => n.data.type === ComponentType.KNOWLEDGE_BASE);
    
    for (const node of kbNodes) {
      const kbData = node.data as KnowledgeBaseNodeData;
      const docs =  kbData.documents|| [];

      const uploadedDocs = [];
      for (const doc of docs) {
        if (doc.status=="uploading" && doc.file) {
          const uploaded = await apiService.uploadDocument(doc.file);
          await apiService.processDocument(uploaded.id, kbData.chunkSize);
          uploadedDocs.push({ ...uploaded, uploaded: true });
        } else {
          uploadedDocs.push(doc);
        }
      }

      // update the node in store with uploaded docs
      useWorkflowStore.getState().updateNodeData(node.id, {
        ...kbData,
        documents: uploadedDocs,
      });
    }
      const workflow = await apiService.saveWorkflow({
        id: workflowId,
        name: workflowName,
        nodes,
        edges,
        isValid: validateWorkflow(),
      });
      
      setWorkflowId(workflow.id);
      toast.success('Workflow saved successfully');
      
      // Update URL if this was a new workflow
      if (!id || id === 'new') {
        navigate(`/workflow/${workflow.id}`, { replace: true });
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to save workflow';
      toast.error(errorMessage);
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuildStack = async () => {
    const isValid = validateWorkflow();
    
    if (isValid) {
      // Auto-save before validating
      await handleSaveWorkflow();
      toast.success('Workflow validated successfully!');
    } else {
      toast.error('Workflow validation failed. Please check your configuration.');
    }
  };

  const handleChatWithStack = async () => {
    const isValid = validateWorkflow();
    
    if (isValid) {
      // Ensure workflow is saved before chatting
      if (!workflowId) {
        await handleSaveWorkflow();
      }
      setIsChatOpen(true);
    } else {
      toast.error('Please validate your workflow before chatting.');
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <Header
        onBuildStack={handleBuildStack}
        onChatWithStack={handleChatWithStack}
        onSave={handleSaveWorkflow}
        onBack={() => navigate('/workflows')}
        isSaving={loading}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Component Library Panel */}
        <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
          <ComponentLibrary />
        </div>

        {/* Workflow Canvas */}
        <div className="flex-1 bg-gray-50">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <WorkflowCanvas />
          )}
        </div>

        {/* Configuration Panel */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          <ConfigurationPanel />
        </div>
      </div>

      {/* Chat Modal */}
      {isChatOpen && workflowId && (
        <ChatModal
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          workflowName={workflowName}
          workflowId={workflowId}
        />
      )}
    </div>
  );
};

export default WorkflowBuilder;