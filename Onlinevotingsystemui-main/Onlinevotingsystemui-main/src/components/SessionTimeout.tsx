import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

interface SessionTimeoutProps {
  onTimeout: () => void;
}

export default function SessionTimeout({ onTimeout }: SessionTimeoutProps) {
  const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes
  const WARNING_TIME = 2 * 60 * 1000; // 2 minutes before timeout
  
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [showWarning, setShowWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(SESSION_DURATION);

  // Reset activity timer
  const resetTimer = () => {
    setLastActivity(Date.now());
    setShowWarning(false);
  };

  // Track user activity
  useEffect(() => {
    const events = ['touchstart', 'touchmove', 'touchend', 'mousedown', 'keydown', 'scroll', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, resetTimer);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, []);

  // Check session timeout
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceLastActivity = Date.now() - lastActivity;
      const remaining = SESSION_DURATION - timeSinceLastActivity;

      setTimeRemaining(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        onTimeout();
      } else if (remaining <= WARNING_TIME && !showWarning) {
        setShowWarning(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastActivity, showWarning, onTimeout]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!showWarning) {
    return null;
  }

  return (
    <div className="fixed top-4 left-4 right-4 z-50 animate-in slide-in-from-top">
      <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl shadow-2xl p-4 mx-auto max-w-md">
        <div className="flex items-start gap-3">
          <div className="bg-amber-100 p-2 rounded-xl flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-amber-900 mb-1 text-sm">Session Timeout Warning</h4>
            <p className="text-xs text-amber-800 mb-2 leading-relaxed">
              Your session will expire in <strong className="font-bold text-base">{formatTime(timeRemaining)}</strong> due to inactivity.
            </p>
            <p className="text-xs text-amber-700">
              Tap anywhere to stay logged in.
            </p>
          </div>
          <Clock className="w-5 h-5 text-amber-600 animate-pulse flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}
