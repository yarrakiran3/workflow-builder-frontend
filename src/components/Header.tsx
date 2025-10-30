import { ArrowLeft, Save, Play, MessageSquare } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflowStore';

interface HeaderProps {
  onBuildStack: () => void;
  onChatWithStack: () => void;
  onSave: () => void;
  onBack: () => void;
  isSaving?: boolean;
}

const Header = ({ onBuildStack, onChatWithStack, onSave, onBack, isSaving }: HeaderProps) => {
  const { workflowName, setWorkflowName, isWorkflowValid } = useWorkflowStore();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          
          <div className="border-l border-gray-300 h-6" />
          
          <input
            type="text"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="text-xl font-semibold text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0 px-2 py-1 rounded hover:bg-gray-50"
            placeholder="Workflow Name"
          />
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={16} />
            <span>{isSaving ? 'Saving...' : 'Save'}</span>
          </button>

          <button
            onClick={onBuildStack}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Play size={16} />
            <span>Build Stack</span>
          </button>

          <button
            onClick={onChatWithStack}
            disabled={!isWorkflowValid}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors
              ${isWorkflowValid
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <MessageSquare size={16} />
            <span>Chat with Stack</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;