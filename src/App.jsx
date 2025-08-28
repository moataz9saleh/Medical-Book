import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import ChaptersPage from './Pages/ChaptersPage';
import ChapterContent from './Pages/ChapterContent';
import FilteredContent from './Pages/FilteredContentPage';
import DiseasesList from './Pages/DiseaseInChapter';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/chapters" replace />} />
          <Route path="/chapters" element={<ChaptersPage />} />
          <Route path="/chapter/:id" element={<DiseasesList />} />
          <Route path="/disease/:id" element={<ChapterContent />} />
          <Route path="/filtered-content" element={<FilteredContent />} />
          <Route path="*" element={<Navigate to="/chapters" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
