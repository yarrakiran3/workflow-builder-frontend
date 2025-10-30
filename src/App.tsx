import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WorkflowBuilder from './pages/WorkFlowBuilder';
import WorkflowList from './pages/WorkFlowList';
import './index.css';

function App() {
  return (
    <Router>
      <div className="h-screen w-screen overflow-hidden bg-gray-50">
        
        
        <Routes>
        <Route path="/" element={<Navigate to="/workflows" replace />} />
          <Route path="/workflows" element={<WorkflowList />} />
          <Route path="/workflow/new" element={<WorkflowBuilder />} />
          <Route path="/workflow/:id" element={<WorkflowBuilder />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;