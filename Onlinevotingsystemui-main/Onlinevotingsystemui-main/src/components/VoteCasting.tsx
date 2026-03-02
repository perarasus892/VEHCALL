import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertTriangle, Shield, X } from 'lucide-react';

interface VoteCastingProps {
  user: any;
  onVoteSubmitted: () => void;
  onLogout: () => void;
}

export default function VoteCasting({ user, onVoteSubmitted, onLogout }: VoteCastingProps) {
  const navigate = useNavigate();
  const { electionId } = useParams();
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [voteReceipt, setVoteReceipt] = useState<any>(null);
  const [step, setStep] = useState(1); // 1: Instructions, 2: Voting, 3: Confirm

  // Mock candidates data
  const candidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      party: 'Democratic Party',
      symbol: '🦅',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
      slogan: 'Progress for All'
    },
    {
      id: 2,
      name: 'Michael Chen',
      party: 'Republican Party',
      symbol: '🦁',
      photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&h=200&fit=crop',
      slogan: 'Strength and Unity'
    },
    {
      id: 3,
      name: 'Aisha Patel',
      party: 'Independent',
      symbol: '🌟',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
      slogan: 'Voice of the People'
    },
    {
      id: 4,
      name: 'Robert Williams',
      party: 'Green Party',
      symbol: '🌱',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      slogan: 'Sustainable Future'
    }
  ];

  // Prevent back button navigation
  useEffect(() => {
    if (step > 1) {
      const handlePopState = (e: PopStateEvent) => {
        e.preventDefault();
        window.history.pushState(null, '', window.location.pathname);
        alert('Back navigation is disabled during voting for security.');
      };

      window.history.pushState(null, '', window.location.pathname);
      window.addEventListener('popstate', handlePopState);

      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }
  }, [step]);

  const handleStartVoting = () => {
    setStep(2);
  };

  const handleCandidateSelect = (candidateId: number) => {
    setSelectedCandidate(candidateId);
  };

  const handleProceedToConfirm = () => {
    if (selectedCandidate === null) {
      alert('Please select a candidate before proceeding.');
      return;
    }
    setStep(3);
  };

  const handleConfirmVote = () => {
    setShowConfirmModal(true);
  };

  const handleFinalSubmit = () => {
    // Generate vote receipt
    const receipt = {
      voteId: `VOTE-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      hash: `${Math.random().toString(36).substr(2, 16).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      electionId: electionId,
      voterId: user.voterId
    };

    setVoteReceipt(receipt);
    setShowConfirmModal(false);
    setShowSuccessScreen(true);
    onVoteSubmitted();
  };

  const selectedCandidateData = candidates.find(c => c.id === selectedCandidate);

  if (showSuccessScreen && voteReceipt) {
    return (
      <div className="flex-1 overflow-auto bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-5">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-6 text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Vote Successfully Cast!</h1>
            <p className="text-gray-600 mb-6 text-sm">Your vote has been securely recorded and encrypted</p>

            {/* Vote Receipt */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-5 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Vote Receipt
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex justify-between items-start pb-3 border-b border-blue-200">
                  <span className="text-xs text-gray-600 font-medium">Vote ID:</span>
                  <span className="font-mono text-xs font-bold text-blue-600 text-right break-all ml-2">{voteReceipt.voteId}</span>
                </div>
                <div className="flex justify-between items-start pb-3 border-b border-blue-200">
                  <span className="text-xs text-gray-600 font-medium">Hash:</span>
                  <span className="font-mono text-xs font-bold text-blue-600 text-right break-all ml-2">{voteReceipt.hash}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-blue-200">
                  <span className="text-xs text-gray-600 font-medium">Time:</span>
                  <span className="text-xs font-semibold">{new Date(voteReceipt.timestamp).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-600 font-medium">Voter ID:</span>
                  <span className="text-xs font-semibold font-mono">{voteReceipt.voterId}</span>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 mb-6">
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Important:</strong> Save this receipt for verification. Your vote is anonymous and cannot be traced to you.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-blue-600 active:bg-blue-700 text-white font-semibold py-4 rounded-2xl transition-colors"
              >
                Return to Dashboard
              </button>
              <button
                onClick={() => navigate('/results')}
                className="w-full bg-green-600 active:bg-green-700 text-white font-semibold py-4 rounded-2xl transition-colors"
              >
                View Results
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 pt-6 pb-5">
        <div className="flex items-center justify-between mb-3">
          {step === 1 && (
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 bg-white/20 rounded-xl active:bg-white/30"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
          )}
          {step > 1 && <div className="w-9"></div>}
          
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
            <p className="text-xs text-blue-100 font-semibold">Step {step} of 3</p>
          </div>
        </div>
        <h1 className="text-white text-xl font-bold">Presidential Election 2024</h1>
        <p className="text-blue-100 text-sm">Cast Your Vote Securely</p>
      </div>

      <div className="flex-1 overflow-auto px-5 pt-5 pb-6">
        {/* Step 1: Instructions */}
        {step === 1 && (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 mb-5">
              <div className="text-center mb-6">
                <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Voting Instructions</h2>
                <p className="text-sm text-gray-600">Please read carefully</p>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3">
                  <div className="bg-blue-600 text-white w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Review All Candidates</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Take your time to review all candidates and their information
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-600 text-white w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Select One Candidate</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Tap on your preferred candidate. You can only vote for one
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-600 text-white w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Confirm Your Vote</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Review carefully. Once submitted, your vote cannot be changed
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-600 text-white w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Receive Vote Receipt</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      You'll receive a secure receipt with a unique Vote ID
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-2xl p-4">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-red-900 mb-1 text-sm">Security Notice</h4>
                    <ul className="text-xs text-red-800 space-y-1 leading-relaxed">
                      <li>• Back navigation disabled once you start</li>
                      <li>• Your vote is anonymous and encrypted</li>
                      <li>• You can only vote once</li>
                      <li>• Don't close the app during voting</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartVoting}
              className="w-full bg-blue-600 active:bg-blue-700 text-white font-bold py-5 rounded-2xl transition-colors shadow-lg shadow-blue-200"
            >
              I Understand - Proceed to Vote
            </button>
          </div>
        )}

        {/* Step 2: Candidate Selection */}
        {step === 2 && (
          <div className="max-w-md mx-auto pb-24">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Select Your Candidate</h2>
            <p className="text-gray-600 mb-5 text-sm">Tap on a candidate to select them</p>

            <div className="space-y-3">
              {candidates.map((candidate) => (
                <button
                  key={candidate.id}
                  onClick={() => handleCandidateSelect(candidate.id)}
                  className={`w-full border-2 rounded-2xl p-4 transition-all text-left active:scale-98 ${
                    selectedCandidate === candidate.id
                      ? 'border-blue-600 bg-blue-50 shadow-lg shadow-blue-200'
                      : 'border-gray-200 bg-white active:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedCandidate === candidate.id
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedCandidate === candidate.id && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="w-14 h-14 rounded-xl object-cover border-2 border-gray-200"
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-0.5 truncate">{candidate.name}</h3>
                      <p className="text-gray-600 text-xs mb-1 truncate">{candidate.party}</p>
                      <p className="text-gray-500 text-xs italic truncate">"{candidate.slogan}"</p>
                    </div>

                    <div className="text-3xl flex-shrink-0">{candidate.symbol}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t-2 border-gray-200">
              <button
                onClick={handleProceedToConfirm}
                disabled={selectedCandidate === null}
                className="w-full bg-blue-600 active:bg-blue-700 disabled:bg-gray-400 disabled:active:bg-gray-400 text-white font-bold py-5 rounded-2xl transition-colors shadow-lg disabled:shadow-none"
              >
                Proceed to Confirmation
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && selectedCandidateData && (
          <div className="max-w-md mx-auto pb-24">
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 mb-5">
              <div className="text-center mb-6">
                <div className="bg-amber-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-amber-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Confirm Your Vote</h2>
                <p className="text-sm text-gray-600">Verify your selection</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4 text-center text-sm">Your Selected Candidate</h3>
                <div className="flex flex-col items-center gap-4">
                  <img
                    src={selectedCandidateData.photo}
                    alt={selectedCandidateData.name}
                    className="w-24 h-24 rounded-2xl object-cover border-4 border-blue-300 shadow-lg"
                  />
                  <div className="text-center">
                    <div className="text-4xl mb-2">{selectedCandidateData.symbol}</div>
                    <h4 className="text-lg font-bold text-gray-900">{selectedCandidateData.name}</h4>
                    <p className="text-sm text-gray-600">{selectedCandidateData.party}</p>
                    <p className="text-xs text-gray-500 italic mt-1">"{selectedCandidateData.slogan}"</p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
                <p className="text-xs text-red-800 text-center leading-relaxed">
                  <strong>Warning:</strong> Once you submit, your vote cannot be changed or cancelled. 
                  Ensure this is your final choice.
                </p>
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t-2 border-gray-200">
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-200 active:bg-gray-300 text-gray-700 font-bold py-5 rounded-2xl transition-colors"
                >
                  Go Back
                </button>
                <button
                  onClick={handleConfirmVote}
                  className="flex-1 bg-blue-600 active:bg-blue-700 text-white font-bold py-5 rounded-2xl transition-colors shadow-lg shadow-blue-200"
                >
                  Submit Vote
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && selectedCandidateData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-5 z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6">
            <div className="text-center mb-5">
              <div className="bg-red-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Final Confirmation</h3>
              <p className="text-sm text-gray-600">Are you absolutely sure?</p>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 mb-5">
              <p className="text-xs text-center leading-relaxed">
                You are about to cast your vote for:<br />
                <strong className="text-base text-blue-900 block mt-1">{selectedCandidateData.name}</strong>
                <span className="text-gray-600 block mt-1">{selectedCandidateData.party}</span>
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 bg-gray-200 active:bg-gray-300 text-gray-700 font-bold py-4 rounded-2xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleFinalSubmit}
                className="flex-1 bg-red-600 active:bg-red-700 text-white font-bold py-4 rounded-2xl transition-colors"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
