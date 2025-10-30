import { useState, useEffect } from 'react';
import { WorkflowNode, KnowledgeBaseNodeData, UploadedDocument } from '@/types/workflow';
import { useWorkflowStore } from '@/store/workflowStore';
import { Upload, X, FileText, Save, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '@/services/api';

interface KnowledgeBaseConfigProps {
  node: WorkflowNode;
}

const KnowledgeBaseConfig = ({ node }: KnowledgeBaseConfigProps) => {
  const { updateNodeData } = useWorkflowStore();
  const nodeData = node.data as KnowledgeBaseNodeData;
  
  const [documents, setDocuments] = useState<UploadedDocument[]>(nodeData.documents || []);
  const [embeddingModel, setEmbeddingModel] = useState< 'gemini'>(nodeData.embeddingModel || 'openai');
  const [chunkSize, setChunkSize] = useState(nodeData.chunkSize || 500);
  const [passContextToLLM, setPassContextToLLM] = useState(nodeData.passContextToLLM ?? true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setDocuments(nodeData.documents || []);
    setEmbeddingModel(nodeData.embeddingModel || 'openai');
    setChunkSize(nodeData.chunkSize || 500);
    setPassContextToLLM(nodeData.passContextToLLM ?? true);
  }, [node.id]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const file = files[0];

    // Validate file type
    const validTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      toast.error('Invalid file type. Please upload PDF, TXT, or DOC files.');
      setUploading(false);
      return;
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error('File too large. Maximum size is 10MB.');
      setUploading(false);
      return;
    }

    try {
      // Store locally (not uploaded yet)
      const newDoc: UploadedDocument = {
        id: URL.createObjectURL(file), // temporary unique identifier
        name: file.name,
        file: file, // store the File object itself
        size: file.size,
        uploadedAt: new Date().toISOString(),
        status: 'completed',
      };

      setDocuments([...documents, newDoc]);

      
      
      // Clear file input
      e.target.value = '';
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to upload document';
      toast.error(errorMessage);
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveDocument = async (docId: string) => {
    try {
      await apiService.deleteDocument(docId);
      setDocuments(documents.filter(doc => doc.id !== docId));
      toast.success('Document removed');
    } catch (error) {
      toast.error('Failed to remove document');
      console.error('Delete error:', error);
    }
  };

  const handleSave = () => {
    updateNodeData(node.id, {
      documents,
      embeddingModel,
      chunkSize,
      passContextToLLM,
      configured: documents.length > 0,
    });
    toast.success('Knowledge Base configured');
  };

  return (
    <div className="space-y-4">
      {/* Document Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Documents
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
          <input
            type="file"
            accept=".pdf,.txt,.doc,.docx"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
            disabled={uploading}
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center"
          >
            {uploading ? (
              <Loader size={32} className="text-primary-500 animate-spin mb-2" />
            ) : (
              <Upload size={32} className="text-gray-400 mb-2" />
            )}
            <span className="text-sm text-gray-600">
              {uploading ? 'Uploading...' : 'Click to upload PDF, TXT, DOC'}
            </span>
          </label>
        </div>
      </div>

      {/* Uploaded Documents List */}
      {documents.length > 0 && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Uploaded Documents ({documents.length})
          </label>
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-2 flex-1 min-w-0">
                <FileText size={16} className="text-gray-500 flex-shrink-0" />
                <span className="text-sm text-gray-700 truncate">{doc.name}</span>
              </div>
              <button
                onClick={() => handleRemoveDocument(doc.id)}
                className="text-red-500 hover:text-red-700 flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Embedding Model */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Embedding Model
        </label>
        <select
          value={embeddingModel}
          onChange={(e) => setEmbeddingModel(e.target.value as  'gemini')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="gemini">Gemini Embeddings</option>
        </select>
      </div>

      {/* Chunk Size */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Chunk Size: {chunkSize}
        </label>
        <input
          type="range"
          min="100"
          max="1000"
          step="50"
          value={chunkSize}
          onChange={(e) => setChunkSize(Number(e.target.value))}
          className="w-full"
        />
        <p className="mt-1 text-xs text-gray-500">
          Size of text chunks for embedding (100-1000 characters)
        </p>
      </div>

      {/* Pass Context Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Pass Context to LLM
        </label>
        <button
          onClick={() => setPassContextToLLM(!passContextToLLM)}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors
            ${passContextToLLM ? 'bg-primary-600' : 'bg-gray-300'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${passContextToLLM ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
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

export default KnowledgeBaseConfig;