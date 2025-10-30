import { MessageSquare, Database, Cpu, MonitorPlay } from 'lucide-react';
import { ComponentType, ComponentConfig } from '@/types/workflow';

const components: ComponentConfig[] = [
  {
    type: ComponentType.USER_QUERY,
    icon: 'MessageSquare',
    label: 'User Query',
    description: 'Entry point for user questions',
    color: 'bg-blue-500',
  },
  {
    type: ComponentType.KNOWLEDGE_BASE,
    icon: 'Database',
    label: 'Knowledge Base',
    description: 'Upload and process documents',
    color: 'bg-green-500',
  },
  {
    type: ComponentType.LLM_ENGINE,
    icon: 'Cpu',
    label: 'LLM Engine',
    description: 'Process queries with AI',
    color: 'bg-purple-500',
  },
  {
    type: ComponentType.OUTPUT,
    icon: 'MonitorPlay',
    label: 'Output',
    description: 'Display final response',
    color: 'bg-orange-500',
  },
];

const iconMap = {
  MessageSquare,
  Database,
  Cpu,
  MonitorPlay,
};

const ComponentLibrary = () => {
  const onDragStart = (event: React.DragEvent, componentType: ComponentType) => {
    event.dataTransfer.setData('application/reactflow', componentType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Components</h2>
      
      <div className="space-y-3">
        {components.map((component) => {
          const Icon = iconMap[component.icon as keyof typeof iconMap];
          
          return (
            <div
              key={component.type}
              draggable
              onDragStart={(e) => onDragStart(e, component.type)}
              className="p-4 bg-white border-2 border-gray-200 rounded-lg cursor-move hover:border-primary-400 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start space-x-3">
                <div className={`${component.color} p-2 rounded-lg text-white`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {component.label}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {component.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          💡 <strong>Tip:</strong> Drag components onto the canvas to build your workflow
        </p>
      </div>
    </div>
  );
};

export default ComponentLibrary;