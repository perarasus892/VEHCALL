import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthModule from './components/AuthModule';
import VoterDashboard from './components/VoterDashboard';
import VoteCasting from './components/VoteCasting';
import ResultsModule from './components/ResultsModule';
import AdminDashboard from './components/AdminDashboard';
import SessionTimeout from './components/SessionTimeout';
import BottomNav from './components/BottomNav';
import './styles/globals.css';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('votingSystemUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Check if user has already voted
    const votedStatus = localStorage.getItem('hasVoted');
    if (votedStatus === 'true') {
      setHasVoted(true);
    }

    // Prevent zoom on mobile
    const viewport = document.querySelector('meta[name=viewport]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
    localStorage.setItem('votingSystemUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('votingSystemUser');
    localStorage.removeItem('hasVoted');
    setHasVoted(false);
  };

  const handleVoteSubmitted = () => {
    setHasVoted(true);
    localStorage.setItem('hasVoted', 'true');
  };

  return (
    <Router>
      {user && <SessionTimeout onTimeout={handleLogout} />}
      <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
        <Routes>
          <Route 
            path="/auth" 
            element={
              user ? (
                <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />
              ) : (
                <AuthModule onLogin={handleLogin} />
              )
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              user && user.role === 'voter' ? (
                <>
                  <VoterDashboard user={user} onLogout={handleLogout} hasVoted={hasVoted} />
                  <BottomNav currentRoute="dashboard" userRole={user.role} />
                </>
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route 
            path="/vote/:electionId" 
            element={
              user && user.role === 'voter' && !hasVoted ? (
                <VoteCasting user={user} onVoteSubmitted={handleVoteSubmitted} onLogout={handleLogout} />
              ) : (
                <Navigate to="/dashboard" />
              )
            } 
          />
          <Route 
            path="/results" 
            element={
              user ? (
                <>
                  <ResultsModule user={user} onLogout={handleLogout} hasVoted={hasVoted} />
                  {user.role === 'voter' && <BottomNav currentRoute="results" userRole={user.role} />}
                </>
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route 
            path="/admin" 
            element={
              user && user.role === 'admin' ? (
                <>
                  <AdminDashboard user={user} onLogout={handleLogout} />
                  <BottomNav currentRoute="admin" userRole={user.role} />
                </>
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route 
            path="/profile" 
            element={
              user ? (
                <>
                  <div className="flex-1 overflow-auto pb-20 px-4 pt-6">
                    <div className="max-w-md mx-auto">
                      <h1 className="text-2xl font-bold mb-6">Profile</h1>
                      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                        <div>
                          <p className="text-sm text-gray-600">Name</p>
                          <p className="font-semibold text-lg">{user.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="font-semibold">{user.email}</p>
                        </div>
                        {user.voterId && (
                          <div>
                            <p className="text-sm text-gray-600">Voter ID</p>
                            <p className="font-mono font-semibold">{user.voterId}</p>
                          </div>
                        )}
                        <div>
                          <p className="text-sm text-gray-600">Role</p>
                          <p className="font-semibold capitalize">{user.role}</p>
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full mt-6 bg-red-600 text-white py-4 rounded-2xl font-semibold active:bg-red-700"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                  <BottomNav currentRoute="profile" userRole={user.role} />
                </>
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />
          <Route path="/" element={<Navigate to="/auth" />} />
        </Routes>
      </div>
    </Router>
  );
}
