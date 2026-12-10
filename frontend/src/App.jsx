import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Features from './pages/Features';
import HowItWorks from './pages/HowItWorks';
import AuthenticatedHome from './Authenticated_Pages/AuthenticatedHome';
import { useSelector } from 'react-redux';
import getUser from './Hooks/getUser';

import AiAssistant from './Authenticated_Pages/AiAssistant';
import Profile from './Authenticated_Pages/Profile';
import HomeContent from './Authenticated_Pages/HomeContent';
import HealthDiagonosis from './Authenticated_Pages/HealthDiagonosis';

function App() {
  getUser()

  let { user, loading } = useSelector((state) => state.user);

  return (
    <Router>
      <Routes>
        {/* While auth is loading, render nothing — preserves the current URL */}
        {loading ? (
          <Route path="*" element={null} />
        ) : (
          <>
            {/* Public routes - not accessible if user is logged in */}
            <Route path="/" element={!user ? <Home /> : <Navigate to="/authenticated-home" replace />} />
            <Route path="/features" element={!user ? <Features /> : <Navigate to="/authenticated-home" replace />} />
            <Route path="/how-it-works" element={!user ? <HowItWorks /> : <Navigate to="/authenticated-home" replace />} />

            {/* Protected authenticated layout - navbar + sidebar persist across child routes */}
            <Route element={user ? <AuthenticatedHome /> : <Navigate to="/" replace />}>
              <Route path="/authenticated-home" element={<HomeContent />} />
              <Route path="/health-diagnosis" element={<HealthDiagonosis />} />
              <Route path="/ai-assistant" element={<AiAssistant />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Catch-all route */}
            <Route path="*" element={<Navigate to={user ? "/authenticated-home" : "/"} replace />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;