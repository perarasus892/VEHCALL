import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, LogOut, Users, Vote, BarChart3, Settings, 
  Plus, Edit, Trash2, Eye, UserCheck, Calendar, TrendingUp,
  AlertTriangle, CheckCircle, Clock
} from 'lucide-react';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateElectionModal, setShowCreateElectionModal] = useState(false);

  // Mock data
  const stats = {
    totalVoters: 1245678,
    activeElections: 3,
    totalVotes: 867234,
    voterTurnout: 69.6
  };

  const elections = [
    {
      id: 1,
      title: 'Presidential Election 2024',
      startDate: '2024-11-01',
      endDate: '2024-11-05',
      status: 'active',
      totalVotes: 117500,
      eligibleVoters: 1245678
    },
    {
      id: 2,
      title: 'State Assembly Election',
      startDate: '2024-12-01',
      endDate: '2024-12-03',
      status: 'upcoming',
      totalVotes: 0,
      eligibleVoters: 456789
    },
    {
      id: 3,
      title: 'Local Council Election',
      startDate: '2024-10-15',
      endDate: '2024-10-20',
      status: 'completed',
      totalVotes: 89234,
      eligibleVoters: 123456
    }
  ];

  const recentVoters = [
    { id: 1, voterId: 'VTR2024001', name: 'John Doe', timestamp: '2024-01-19 14:32:15', election: 'Presidential Election 2024' },
    { id: 2, voterId: 'VTR2024002', name: 'Jane Smith', timestamp: '2024-01-19 14:28:42', election: 'Presidential Election 2024' },
    { id: 3, voterId: 'VTR2024003', name: 'Mike Johnson', timestamp: '2024-01-19 14:15:33', election: 'Presidential Election 2024' },
    { id: 4, voterId: 'VTR2024004', name: 'Sarah Williams', timestamp: '2024-01-19 14:05:18', election: 'Presidential Election 2024' }
  ];

  const candidates = [
    { id: 1, name: 'Sarah Johnson', party: 'Democratic Party', election: 'Presidential Election 2024', votes: 45230 },
    { id: 2, name: 'Michael Chen', party: 'Republican Party', election: 'Presidential Election 2024', votes: 38450 },
    { id: 3, name: 'Aisha Patel', party: 'Independent', election: 'Presidential Election 2024', votes: 22100 },
    { id: 4, name: 'Robert Williams', party: 'Green Party', election: 'Presidential Election 2024', votes: 11720 }
  ];

  const securityLogs = [
    { id: 1, type: 'success', message: 'User VTR2024001 successfully cast vote', timestamp: '2024-01-19 14:32:15' },
    { id: 2, type: 'warning', message: 'Failed login attempt from IP 192.168.1.105', timestamp: '2024-01-19 14:20:33' },
    { id: 3, type: 'success', message: 'Election "Presidential Election 2024" started', timestamp: '2024-01-19 08:00:00' },
    { id: 4, type: 'info', message: 'Database backup completed', timestamp: '2024-01-19 03:00:00' }
  ];

  return (
    <div className="flex-1 overflow-auto pb-20">
      {/* Mobile Header */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 px-5 pt-8 pb-6 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-blue-200 text-xs font-medium">Admin Portal</p>
            <h1 className="text-white text-xl font-bold">{user.name}</h1>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b-2 border-gray-200 px-2 py-2 sticky top-0 z-10">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'elections', label: 'Elections', icon: Vote },
            { id: 'voters', label: 'Voters', icon: Users },
            { id: 'candidates', label: 'Candidates', icon: UserCheck },
            { id: 'logs', label: 'Logs', icon: Shield }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 active:bg-gray-200'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-5 pb-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Total Voters</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalVoters.toLocaleString()}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Vote className="w-6 h-6 text-green-600" />
                  </div>
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Active Elections</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeElections}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Total Votes Cast</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalVotes.toLocaleString()}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-orange-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Voter Turnout</p>
                <p className="text-2xl font-bold text-gray-900">{stats.voterTurnout}%</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Voting Activity</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Voter ID</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Election</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentVoters.map((voter) => (
                      <tr key={voter.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm font-mono">{voter.voterId}</td>
                        <td className="py-3 px-4 text-sm">{voter.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">{voter.election}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">{voter.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid sm:grid-cols-3 gap-4">
              <button
                onClick={() => setShowCreateElectionModal(true)}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-6 rounded-xl shadow-md transition-all flex items-center gap-3"
              >
                <Plus className="w-6 h-6" />
                <span className="font-semibold">Create New Election</span>
              </button>

              <button
                onClick={() => setActiveTab('voters')}
                className="bg-white hover:bg-gray-50 border-2 border-gray-200 p-6 rounded-xl shadow-md transition-all flex items-center gap-3"
              >
                <Users className="w-6 h-6 text-blue-600" />
                <span className="font-semibold text-gray-900">Manage Voters</span>
              </button>

              <button
                onClick={() => setActiveTab('logs')}
                className="bg-white hover:bg-gray-50 border-2 border-gray-200 p-6 rounded-xl shadow-md transition-all flex items-center gap-3"
              >
                <Shield className="w-6 h-6 text-green-600" />
                <span className="font-semibold text-gray-900">View Security Logs</span>
              </button>
            </div>
          </>
        )}

        {/* Elections Tab */}
        {activeTab === 'elections' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Elections</h2>
              <button
                onClick={() => setShowCreateElectionModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Create Election
              </button>
            </div>

            <div className="space-y-4">
              {elections.map((election) => (
                <div key={election.id} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{election.title}</h3>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          election.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : election.status === 'upcoming'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {election.status.charAt(0).toUpperCase() + election.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(election.startDate).toLocaleDateString()} - {new Date(election.endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{election.eligibleVoters.toLocaleString()} eligible voters</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Vote className="w-4 h-4" />
                          <span>{election.totalVotes.toLocaleString()} votes cast</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors" title="View Details">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-2 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors" title="Edit">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {election.status === 'active' && (
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Voting Progress</span>
                        <span>{((election.totalVotes / election.eligibleVoters) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${(election.totalVotes / election.eligibleVoters) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Voters Tab */}
        {activeTab === 'voters' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Registered Voters</h2>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Plus className="w-5 h-5" />
                Add Voter
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="mb-4">
                <input
                  type="search"
                  placeholder="Search voters by ID, name, or email..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Voter ID</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentVoters.map((voter) => (
                      <tr key={voter.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm font-mono">{voter.voterId}</td>
                        <td className="py-3 px-4 text-sm font-semibold">{voter.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">voter{voter.id}@example.com</td>
                        <td className="py-3 px-4">
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded" title="View">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1 hover:bg-gray-100 rounded" title="Edit">
                              <Edit className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Candidates Tab */}
        {activeTab === 'candidates' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Candidates</h2>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Plus className="w-5 h-5" />
                Add Candidate
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="space-y-4">
                {candidates.map((candidate) => (
                  <div key={candidate.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{candidate.name}</h4>
                      <p className="text-sm text-gray-600 mb-1">{candidate.party}</p>
                      <p className="text-xs text-gray-500">{candidate.election}</p>
                      <p className="text-sm font-semibold text-blue-600 mt-2">{candidate.votes.toLocaleString()} votes</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-2 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Security Logs Tab */}
        {activeTab === 'logs' && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Security & Activity Logs</h2>
            
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="space-y-3">
                {securityLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`border-l-4 p-4 rounded-r-lg ${
                      log.type === 'success'
                        ? 'border-green-500 bg-green-50'
                        : log.type === 'warning'
                        ? 'border-yellow-500 bg-yellow-50'
                        : 'border-blue-500 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        {log.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />}
                        {log.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />}
                        {log.type === 'info' && <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />}
                        <div>
                          <p className="text-sm font-medium text-gray-900">{log.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Create Election Modal */}
      {showCreateElectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Create New Election</h3>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Election Title</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Presidential Election 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Brief description of the election"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowCreateElectionModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Create Election
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}