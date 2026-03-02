import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { ArrowLeft, TrendingUp, Users, CheckCircle, Shield, Search } from 'lucide-react';

interface ResultsModuleProps {
  user: any;
  onLogout: () => void;
  hasVoted: boolean;
}

export default function ResultsModule({ user, onLogout, hasVoted }: ResultsModuleProps) {
  const navigate = useNavigate();
  const [verifyVoteId, setVerifyVoteId] = useState('');
  const [verificationResult, setVerificationResult] = useState<any>(null);

  // Mock results data
  const results = [
    { name: 'Sarah Johnson', votes: 45230, percentage: 38.5, color: '#3B82F6' },
    { name: 'Michael Chen', votes: 38450, percentage: 32.7, color: '#10B981' },
    { name: 'Aisha Patel', votes: 22100, percentage: 18.8, color: '#F59E0B' },
    { name: 'Robert Williams', votes: 11720, percentage: 10.0, color: '#8B5CF6' }
  ];

  const totalVotes = results.reduce((sum, candidate) => sum + candidate.votes, 0);
  const voterTurnout = 68.4;

  const handleVerifyVote = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (verifyVoteId.trim()) {
      // Mock verification
      setVerificationResult({
        verified: true,
        voteId: verifyVoteId,
        timestamp: new Date().toISOString(),
        status: 'Counted'
      });
    }
  };

  return (
    <div className="flex-1 overflow-auto pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-5 pt-6 pb-5 rounded-b-[2rem]">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-2 bg-white/20 rounded-xl active:bg-white/30 mb-3"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white text-2xl font-bold mb-1">Election Results</h1>
        <p className="text-green-100 text-sm">Presidential Election 2024</p>
      </div>

      <div className="px-5 pt-6 pb-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-4 border-2 border-gray-200">
            <div className="bg-blue-100 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Total Votes</p>
            <p className="text-lg font-bold text-gray-900">{(totalVotes / 1000).toFixed(0)}K</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 border-2 border-gray-200">
            <div className="bg-green-100 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Turnout</p>
            <p className="text-lg font-bold text-gray-900">{voterTurnout}%</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 border-2 border-gray-200">
            <div className="bg-purple-100 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Status</p>
            <p className="text-sm font-bold text-gray-900">
              {hasVoted ? 'Voted' : 'Pending'}
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="space-y-4 mb-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-5 border-2 border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Vote Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={results}>
                <XAxis 
                  dataKey="name" 
                  angle={-15} 
                  textAnchor="end" 
                  height={70} 
                  tick={{ fontSize: 10 }} 
                />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="votes" fill="#3B82F6" radius={[8, 8, 0, 0]}>
                  {results.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl shadow-md p-5 border-2 border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Vote Percentage</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={results}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="percentage"
                >
                  {results.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6 border-2 border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4">Detailed Results</h3>
          
          <div className="space-y-4">
            {results.map((candidate, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`text-xl ${index === 0 ? 'text-yellow-500' : 'text-gray-400'}`}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{candidate.name}</h4>
                      <p className="text-xs text-gray-600">{candidate.votes.toLocaleString()} votes</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold" style={{ color: candidate.color }}>
                      {candidate.percentage}%
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${candidate.percentage}%`,
                      backgroundColor: candidate.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vote Verification */}
        {hasVoted && (
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6 border-2 border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-gray-900">Verify Your Vote</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Enter your Vote ID to verify that your vote has been counted
            </p>

            <form onSubmit={handleVerifyVote} className="mb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={verifyVoteId}
                  onChange={(e) => setVerifyVoteId(e.target.value)}
                  placeholder="Vote ID"
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  className="bg-blue-600 active:bg-blue-700 text-white px-5 py-3 rounded-2xl transition-colors flex items-center gap-2 font-semibold"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Verification Result */}
            {verificationResult && (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-bold text-green-900 mb-2 text-sm">Vote Verified!</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Vote ID:</span>
                        <span className="font-mono font-semibold text-green-800 text-right break-all ml-2">{verificationResult.voteId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Status:</span>
                        <span className="font-semibold text-green-800">{verificationResult.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Time:</span>
                        <span className="font-semibold text-green-800">
                          {new Date(verificationResult.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                      Your vote has been securely recorded and counted. The system maintains your anonymity.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Transparency Notice */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-1 text-sm">Transparency & Security</h4>
              <p className="text-xs text-blue-800 leading-relaxed">
                All results are updated in real-time using blockchain-secured voting data. 
                Each vote is encrypted and anonymized to protect voter privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
