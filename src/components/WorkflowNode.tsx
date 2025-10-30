import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { MessageSquare, Database, Cpu, MonitorPlay, CheckCircle2, AlertCircle } from 'lucide-react';
import { ComponentType, WorkflowNodeData } from '@/types/workflow';

interface WorkflowNodeProps {
  data: WorkflowNodeData;
  selected: boolean;
}

const iconMap = {
  [ComponentType.USER_QUERY]: MessageSquare,
  [ComponentType.KNOWLEDGE_BASE]: Database,
  [ComponentType.LLM_ENGINE]: Cpu,
  [ComponentType.OUTPUT]: MonitorPlay,
};

const colorMap = {
  [ComponentType.USER_QUERY]: 'bg-blue-500',
  [ComponentType.KNOWLEDGE_BASE]: 'bg-green-500',
  [ComponentType.LLM_ENGINE]: 'bg-purple-500',
  [ComponentType.OUTPUT]: 'bg-orange-500',
};

const WorkflowNode = memo(({ data, selected }: WorkflowNodeProps) => {
  const Icon = iconMap[data.type];
  const bgColor = colorMap[data.type];

  return (
    <div
      className={`
        px-4 py-3 rounded-lg border-2 bg-white min-w-[200px]
        ${selected ? 'border-primary-500 shadow-lg' : 'border-gray-300 shadow-md'}
        transition-all duration-200
      `}
    >
      {/* Input Handle */}
      {data.type !== ComponentType.USER_QUERY && (
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-gray-400 !w-3 !h-3"
        />
      )}

      <div className="flex items-center space-x-3">
        <div className={`${bgColor} p-2 rounded-lg text-white`}>
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {data.label}
          </h3>
          <div className="flex items-center mt-1">
            {data.configured ? (
              <div className="flex items-center text-xs text-green-600">
                <CheckCircle2 size={12} className="mr-1" />
                Configured
              </div>
            ) : (
              <div className="flex items-center text-xs text-orange-600">
                <AlertCircle size={12} className="mr-1" />
                Not Configured
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Output Handle */}
      {data.type !== ComponentType.OUTPUT && (
        <Handle
          type="source"
          position={Position.Right}
          className="!bg-gray-400 !w-3 !h-3"
        />
      )}
    </div>
  );
});

WorkflowNode.displayName = 'WorkflowNode';

export default WorkflowNode;