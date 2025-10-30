import { useState, useEffect } from 'react';
import { WorkflowNode, OutputNodeData } from '@/types/workflow';
import { useWorkflowStore } from '@/store/workflowStore';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

interface OutputConfigProps {
  node: WorkflowNode;
}

const OutputConfig = ({ node }: OutputConfigProps) => {
  const { updateNodeData } = useWorkflowStore();
  const nodeData = node.data as OutputNodeData;
  
  const [displayFormat, setDisplayFormat] = useState<'chat' | 'text'>(nodeData.displayFormat || 'chat');

  useEffect(() => {
    setDisplayFormat(nodeData.displayFormat || 'chat');
  }, [node.id]);

  const handleSave = () => {
    updateNodeData(node.id, {
      displayFormat,
      configured: true,
    });
    toast.success('Output component configured');
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Display Format
        </label>
        <select
          value={displayFormat}
          onChange={(e) => setDisplayFormat(e.target.value as 'chat' | 'text')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="chat">Chat Interface</option>
          <option value="text">Simple Text</option>
        </select>
        <p className="mt-1 text-xs text-gray-500">
          Choose how the output will be displayed to users
        </p>
      </div>

      <button
        onClick={handleSave}
        className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
      >
        <Save size={16} />
        <span>Save Configuration</span>
      </button>

      <div className="p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>Note:</strong> This component displays the final response from your workflow.
        </p>
      </div>
    </div>
  );
};

export default OutputConfig;