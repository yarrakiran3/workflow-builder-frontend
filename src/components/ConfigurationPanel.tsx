import { useWorkflowStore } from '@/store/workflowStore';
import { ComponentType } from '@/types/workflow';
import UserQueryConfig from '@/components/configs/UserQueryConfig';
import KnowledgeBaseConfig from '@/components/configs/KnowledgeBaseConfig';
import LLMEngineConfig from '@/components/configs/LLMEngineConfig';
import OutputConfig from '@/components/configs/OutputConfig';
import { Settings } from 'lucide-react';

const ConfigurationPanel = () => {
  const { selectedNode } = useWorkflowStore();

  if (!selectedNode) {
    return (
      <div className="p-6 h-full flex flex-col items-center justify-center text-center">
        <Settings size={48} className="text-gray-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-700 mb-2">
          No Component Selected
        </h3>
        <p className="text-sm text-gray-500">
          Click on a component in the canvas to configure its settings
        </p>
      </div>
    );
  }

  const renderConfig = () => {
    switch (selectedNode.data.type) {
      case ComponentType.USER_QUERY:
        return <UserQueryConfig node={selectedNode} />;
      case ComponentType.KNOWLEDGE_BASE:
        return <KnowledgeBaseConfig node={selectedNode} />;
      case ComponentType.LLM_ENGINE:
        return <LLMEngineConfig node={selectedNode} />;
      case ComponentType.OUTPUT:
        return <OutputConfig node={selectedNode} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Configuration</h2>
        <p className="text-sm text-gray-600 mt-1">{selectedNode.data.label}</p>
      </div>
      <div className="p-4">{renderConfig()}</div>
    </div>
  );
};

export default ConfigurationPanel;