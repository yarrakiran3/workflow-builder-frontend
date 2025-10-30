import { useState, useEffect } from 'react';
import { WorkflowNode, LLMEngineNodeData } from '@/types/workflow';
import { useWorkflowStore } from '@/store/workflowStore';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

interface LLMEngineConfigProps {
  node: WorkflowNode;
}

const LLMEngineConfig = ({ node }: LLMEngineConfigProps) => {
  const { updateNodeData } = useWorkflowStore();
  const nodeData = node.data as LLMEngineNodeData;
  
  const [provider, setProvider] = useState< 'gemini'>(nodeData.provider || 'openai');
  const [model, setModel] = useState(nodeData.model || 'gemini-2.5-flash');
  const [temperature, setTemperature] = useState(nodeData.temperature || 0.7);
  const [maxTokens, setMaxTokens] = useState(nodeData.maxTokens || 2000);
  const [customPrompt, setCustomPrompt] = useState(nodeData.customPrompt || '');
  const [useWebSearch, setUseWebSearch] = useState(nodeData.useWebSearch || false);
  const [webSearchProvider, setWebSearchProvider] = useState<'serpapi' | 'brave'>(nodeData.webSearchProvider || 'brave');

  useEffect(() => {
    setProvider(nodeData.provider);
    setModel(nodeData.model || 'gemini-2.5-flash');
    setTemperature(nodeData.temperature || 0.7);
    setMaxTokens(nodeData.maxTokens || 2000);
    setCustomPrompt(nodeData.customPrompt || '');
    setUseWebSearch(nodeData.useWebSearch || false);
    setWebSearchProvider(nodeData.webSearchProvider || 'brave');
  }, [node.id]);

  const handleSave = () => {
    updateNodeData(node.id, {
      provider,
      model,
      temperature,
      maxTokens,
      customPrompt,
      useWebSearch,
      webSearchProvider,
      configured: true,
    });
    toast.success('LLM Engine configured');
  };

  const geminiModels = ['gemini-2.5-flash'];

  const availableModels = geminiModels;

  return (
    <div className="space-y-4">
      {/* Provider Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          LLM Provider
        </label>
        <select
          value={provider}
          onChange={(e) => {
            const newProvider = e.target.value as  'gemini';
            setProvider(newProvider);
            setModel('gemini');
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="gemini">Google Gemini</option>
        </select>
      </div>

      {/* Model Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Model
        </label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {availableModels.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* Temperature */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Temperature: {temperature.toFixed(1)}
        </label>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="w-full"
        />
        <p className="mt-1 text-xs text-gray-500">
          Controls randomness. Lower = more focused, Higher = more creative
        </p>
      </div>

      {/* Max Tokens */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Max Tokens
        </label>
        <input
          type="number"
          min="100"
          max="4000"
          step="100"
          value={maxTokens}
          onChange={(e) => setMaxTokens(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <p className="mt-1 text-xs text-gray-500">
          Maximum length of the generated response
        </p>
      </div>

      {/* Custom Prompt */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom System Prompt (Optional)
        </label>
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="You are a helpful assistant..."
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Web Search Toggle */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">
            Enable Web Search
          </label>
          <button
            onClick={() => setUseWebSearch(!useWebSearch)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${useWebSearch ? 'bg-primary-600' : 'bg-gray-300'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${useWebSearch ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>

        {useWebSearch && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Provider
            </label>
            <select
              value={webSearchProvider}
              onChange={(e) => setWebSearchProvider(e.target.value as 'serpapi' | 'brave')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="brave">Brave Search</option>
              <option value="serpapi">SerpAPI</option>
            </select>
          </div>
        )}
      </div>

      <button
        onClick={handleSave}
        className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
      >
        <Save size={16} />
        <span>Save Configuration</span>
      </button>
    </div>
  );
};

export default LLMEngineConfig;