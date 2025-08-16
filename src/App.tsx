import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import SuccessPage from './pages/SuccessPage';
import IdCardPage from './pages/IdCardPage';
import ParticipantsPage from './pages/ParticipantsPage';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/success/:id" element={<SuccessPage />} />
          <Route path="/id/:id" element={<IdCardPage />} />
          <Route path="/participants" element={<ParticipantsPage />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;