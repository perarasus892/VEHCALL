import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, AlertCircle, BarChart3, Vote, Shield, ChevronRight } from 'lucide-react';

interface VoterDashboardProps {
  user: any;
  onLogout: () => void;
  hasVoted: boolean;
}

export default function VoterDashboard({ user, onLogout, hasVoted }: VoterDashboardProps) {
  const navigate = useNavigate();

  // Mock election data
  const elections = [
    {
      id: 1,
      title: 'Presidential Election 2024',
      description: 'National Presidential Election',
      startDate: '2024-11-01',
      endDate: '2024-11-05',
      status: 'active',
      isEligible: true,
      category: 'National'
    },
    {
      id: 2,
      title: 'State Assembly Election',
      description: 'State Legislative Assembly',
      startDate: '2024-12-01',
      endDate: '2024-12-03',
      status: 'upcoming',
      isEligible: true,
      category: 'State'
    },
    {
      id: 3,
      title: 'Local Council Election',
      description: 'Municipal Council Member',
      startDate: '2024-10-15',
      endDate: '2024-10-20',
      status: 'completed',
      isEligible: true,
      category: 'Local'
    }
  ];

  const activeElection = elections.find(e => e.status === 'active');

  // Calculate countdown for active election
  const getTimeRemaining = (endDate: string) => {
    const end = new Date(endDate).getTime();
    const now = new Date().getTime();
    const distance = end - now;

    if (distance < 0) return null;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    return { days, hours, minutes };
  };

  const timeRemaining = activeElection ? getTimeRemaining(activeElection.endDate) : null;

  return (
    <div className="flex-1 overflow-auto pb-20">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 px-5 pt-8 pb-6 rounded-b-[2rem]">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-blue-100 text-xs font-medium">Welcome back</p>
              <h1 className="text-white text-xl font-bold">{user.name}</h1>
            </div>
          </div>
        </div>
        
        {/* Status Card */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-xs font-medium mb-1">Voter ID</p>
              <p className="text-white font-mono font-semibold">{user.voterId}</p>
            </div>
            <div className="text-right">
              <p className="text-blue-100 text-xs font-medium mb-1">Status</p>
              <div className="flex items-center gap-2">
                {hasVoted ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-300" />
                    <span className="text-white font-semibold text-sm">Voted</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-yellow-300" />
                    <span className="text-white font-semibold text-sm">Pending</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6 pb-6">
        {/* Countdown Timer */}
        {activeElection && !hasVoted && timeRemaining && (
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 mb-5 border-2 border-red-200">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-gray-900">Election Closing Soon</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                <div className="text-2xl font-bold text-red-600">{timeRemaining.days}</div>
                <div className="text-xs text-gray-600 font-medium">Days</div>
              </div>
              <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                <div className="text-2xl font-bold text-red-600">{timeRemaining.hours}</div>
                <div className="text-xs text-gray-600 font-medium">Hours</div>
              </div>
              <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                <div className="text-2xl font-bold text-red-600">{timeRemaining.minutes}</div>
                <div className="text-xs text-gray-600 font-medium">Minutes</div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {!hasVoted && activeElection && (
              <button
                onClick={() => navigate(`/vote/${activeElection.id}`)}
                className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-5 active:scale-95 transition-transform shadow-lg shadow-blue-200"
              >
                <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                  <Vote className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-white text-left mb-1">Cast Vote</h3>
                <p className="text-xs text-blue-100 text-left">Vote in active election</p>
              </button>
            )}
            
            <button
              onClick={() => navigate('/results')}
              className="bg-white rounded-2xl p-5 active:scale-95 transition-transform shadow-md border-2 border-gray-200"
            >
              <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-left mb-1">Results</h3>
              <p className="text-xs text-gray-600 text-left">View live results</p>
            </button>
          </div>
        </div>

        {/* Elections List */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Elections</h2>
          
          <div className="space-y-3">
            {elections.map((election) => (
              <div
                key={election.id}
                className={`rounded-2xl p-4 border-2 transition-all ${
                  election.status === 'active'
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900 text-base">{election.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{election.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        election.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : election.status === 'upcoming'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {election.status.charAt(0).toUpperCase() + election.status.slice(1)}
                      </span>
                      <span className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                        {election.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs">
                      {new Date(election.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(election.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  {election.status === 'active' && !hasVoted && election.isEligible && (
                    <button
                      onClick={() => navigate(`/vote/${election.id}`)}
                      className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold text-sm flex items-center gap-1 active:bg-blue-700"
                    >
                      Vote
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {election.status === 'active' && hasVoted && (
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Voted
                    </div>
                  )}

                  {election.status === 'completed' && (
                    <button
                      onClick={() => navigate('/results')}
                      className="text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1 active:bg-gray-100"
                    >
                      Results
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-900 mb-1 text-sm">Security Notice</h4>
              <p className="text-xs text-amber-800 leading-relaxed">
                Your session is secure and encrypted. You can only vote once per election. 
                After voting, you cannot change your selection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
