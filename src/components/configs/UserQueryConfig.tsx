import { useState, useEffect } from 'react';
import { WorkflowNode, UserQueryNodeData } from '@/types/workflow';
import { useWorkflowStore } from '@/store/workflowStore';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserQueryConfigProps {
  node: WorkflowNode;
}

const UserQueryConfig = ({ node }: UserQueryConfigProps) => {
  const { updateNodeData } = useWorkflowStore();
  const nodeData = node.data as UserQueryNodeData;
  
  const [placeholder, setPlaceholder] = useState(nodeData.placeholder || '');

  useEffect(() => {
    setPlaceholder(nodeData.placeholder || '');
  }, [node.id]);

  const handleSave = () => {
    updateNodeData(node.id, {
      placeholder,
      configured: true,
    });
    toast.success('User Query component configured');
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Placeholder Text
        </label>
        <input
          type="text"
          value={placeholder}
          onChange={(e) => setPlaceholder(e.target.value)}
          placeholder="Enter your question..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <p className="mt-1 text-xs text-gray-500">
          This text will appear in the query input field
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
          <strong>Note:</strong> This component serves as the entry point for user queries in your workflow.
        </p>
      </div>
    </div>
  );
};

export default UserQueryConfig;