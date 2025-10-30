# Workflow Builder - No-Code AI Workflow Platform

A powerful no-code/low-code web application that enables users to visually create and interact with intelligent AI workflows. Built with React, TypeScript, and React Flow.

## 🚀 Features

- **Visual Workflow Builder**: Drag-and-drop interface for creating AI workflows
- **Four Core Components**:
  - **User Query**: Entry point for user questions
  - **Knowledge Base**: Upload and process documents with vector embeddings
  - **LLM Engine**: Process queries with OpenAI GPT or Google Gemini
  - **Output**: Display final responses in a chat interface
- **Real-time Configuration**: Configure each component with custom settings
- **Workflow Validation**: Automatic validation before execution
- **Chat Interface**: Interactive chat to test workflows
- **Workflow Management**: Save, load, and manage multiple workflows

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API server (FastAPI) running

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Workflow Canvas**: React Flow
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd workflow-builder-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and set your API URL:
```env
VITE_API_URL=http://localhost:8000/api
```

4. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
workflow-builder-frontend/
├── public/
├── src/
│   ├── components/          # React components
│   │   ├── configs/         # Component configuration panels
│   │   │   ├── UserQueryConfig.tsx
│   │   │   ├── KnowledgeBaseConfig.tsx
│   │   │   ├── LLMEngineConfig.tsx
│   │   │   └── OutputConfig.tsx
│   │   ├── ComponentLibrary.tsx
│   │   ├── WorkflowCanvas.tsx
│   │   ├── WorkflowNode.tsx
│   │   ├── ConfigurationPanel.tsx
│   │   ├── Header.tsx
│   │   └── ChatModal.tsx
│   ├── pages/               # Page components
│   │   ├── WorkflowBuilder.tsx
│   │   └── WorkflowList.tsx
│   ├── services/            # API services
│   │   └── api.ts
│   ├── store/               # State management
│   │   └── workflowStore.ts
│   ├── types/               # TypeScript types
│   │   └── workflow.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎯 Usage

### Creating a Workflow

1. **Navigate to Workflows**: Click "New Workflow" on the home page
2. **Add Components**: Drag components from the library onto the canvas
3. **Connect Components**: Draw connections between components
4. **Configure**: Click on each component to configure its settings
5. **Validate**: Click "Build Stack" to validate your workflow
6. **Test**: Click "Chat with Stack" to test your workflow

### Component Configuration

#### User Query Component
- Set placeholder text for the input field
- Automatically configured as entry point

#### Knowledge Base Component
- Upload PDF, TXT, or DOC files
- Choose embedding model (OpenAI or Gemini)
- Adjust chunk size for document processing
- Toggle context passing to LLM

#### LLM Engine Component
- Select provider (OpenAI or Gemini)
- Choose specific model
- Adjust temperature (0-2)
- Set max tokens
- Add custom system prompt
- Enable web search with SerpAPI or Brave

#### Output Component
- Choose display format (Chat or Text)
- Automatically displays workflow results

### Workflow Execution

1. Connect components in logical order:
   ```
   User Query → (Optional) Knowledge Base → LLM Engine → Output
   ```

2. Ensure all components are configured (green check mark)

3. Click "Build Stack" to validate

4. Click "Chat with Stack" to open the chat interface

5. Ask questions and receive AI-powered responses

## 🔌 API Integration

The frontend communicates with the FastAPI backend through the following endpoints:

- `POST /api/workflows` - Save workflow
- `GET /api/workflows` - List all workflows
- `GET /api/workflows/{id}` - Get workflow by ID
- `DELETE /api/workflows/{id}` - Delete workflow
- `POST /api/workflows/validate` - Validate workflow
- `POST /api/workflows/{id}/execute` - Execute workflow
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/{id}/status` - Get document status
- `DELETE /api/documents/{id}` - Delete document
- `GET /api/chat/{workflowId}/history` - Get chat history
- `POST /api/chat/{workflowId}/messages` - Save chat message

## 🎨 Customization

### Styling

The project uses Tailwind CSS. Customize colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom color palette
  }
}
```

### Adding New Components

1. Create component type in `src/types/workflow.ts`
2. Add component config to `ComponentLibrary.tsx`
3. Create configuration panel in `src/components/configs/`
4. Update node creation in `workflowStore.ts`

## 📝 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🐳 Docker Deployment

Build Docker image:
```bash
docker build -t workflow-builder-frontend .
```

Run container:
```bash
docker run -p 3000:3000 -e VITE_API_URL=http://your-api-url workflow-builder-frontend
```

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 is in use, modify `vite.config.ts`:
```typescript
server: {
  port: 3001, // Change to available port
}
```

### API Connection Issues
- Verify backend server is running
- Check VITE_API_URL in `.env`
- Ensure CORS is enabled on backend

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev/) for the workflow canvas
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Zustand](https://github.com/pmndrs/zustand) for state management
- [Lucide](https://lucide.dev/) for icons

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@workflowbuilder.com

---

Built with ❤️ using React and TypeScript