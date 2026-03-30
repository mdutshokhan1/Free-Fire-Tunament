import React, { useState, useEffect } from 'react';
import { Map, DollarSign, Trophy, Calendar, Clock, Swords, Lock } from 'lucide-react';
import { TournamentMatch, Registration, User } from '../types';
import { cn } from '../lib/utils';

interface TournamentCardProps {
  match: TournamentMatch;
  onJoin: (match: TournamentMatch) => void;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ match, onJoin }) => {
  const [isApproved, setIsApproved] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const currentUserStr = localStorage.getItem('ff_current_user');
      const registrationsStr = localStorage.getItem('ff_registrations');
      
      if (currentUserStr && registrationsStr) {
        const currentUser: User = JSON.parse(currentUserStr);
        const registrations: Registration[] = JSON.parse(registrationsStr);
        
        const userReg = registrations.find(
          r => r.matchId === match.id && r.uid === currentUser.uid
        );
        
        if (userReg) {
          setIsRegistered(true);
          setIsApproved(userReg.status === 'Approved');
        } else {
          setIsRegistered(false);
          setIsApproved(false);
        }
      }
    };

    checkStatus();
    window.addEventListener('storage', checkStatus);
    return () => window.removeEventListener('storage', checkStatus);
  }, [match.id]);

  const statusColors = {
    Active: 'text-neon-green border-neon-green/30 bg-neon-green/5',
    Upcoming: 'text-neon-blue border-neon-blue/30 bg-neon-blue/5',
    Completed: 'text-gray-500 border-gray-500/30 bg-gray-500/5',
  };

  return (
    <div className="group relative bg-dark-surface border border-dark-border p-6 transition-all hover:border-neon-green/50 hover:neon-glow-green">
      <div className="flex items-center justify-between mb-6">
        <span className={cn(
          "px-3 py-1 text-[10px] font-black uppercase tracking-widest border rounded-full",
          statusColors[match.status]
        )}>
          {match.status}
        </span>
        <span className="text-xs text-gray-500 font-mono">{match.id}</span>
      </div>

      {match.imageUrl && (
        <div className="w-full h-40 mb-6 bg-dark-bg border border-dark-border overflow-hidden">
          <img 
            src={match.imageUrl} 
            alt={match.title} 
            className="w-full h-full object-cover transition-transform group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      <h3 className="text-2xl font-black uppercase italic mb-6 group-hover:text-neon-green transition-colors">
        {match.title}
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-neon-blue" />
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase font-black">Map</span>
            <span className="text-sm font-bold">{match.map}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-neon-green" />
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase font-black">Entry Fee</span>
            <span className="text-sm font-bold">{match.entryFee}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-neon-pink" />
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase font-black">Prize Pool</span>
            <span className="text-sm font-bold">{match.prizePool}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase font-black">Date</span>
            <span className="text-sm font-bold">{match.date}</span>
          </div>
        </div>
      </div>

      {match.status === 'Upcoming' && (
        <button
          onClick={() => onJoin(match)}
          className="w-full py-3 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all flex items-center justify-center gap-2"
        >
          Join Match <Swords className="w-4 h-4" />
        </button>
      )}

      {match.status === 'Active' && (
        <div className="space-y-2">
          {isApproved ? (
            <div className="p-3 bg-dark-bg border border-neon-green/20 rounded-lg">
              <div className="flex justify-between text-[10px] text-gray-500 uppercase font-black mb-1">
                <span>Room ID</span>
                <span>Password</span>
              </div>
              <div className="flex justify-between font-mono font-bold text-neon-green">
                <span>{match.roomId || 'TBA'}</span>
                <span>{match.password || 'TBA'}</span>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-dark-bg border border-dark-border rounded-lg flex flex-col items-center justify-center text-center">
              <Lock className="w-6 h-6 text-gray-600 mb-2" />
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
                {isRegistered ? 'Awaiting Admin Approval' : 'Join Match to see Room Details'}
              </p>
            </div>
          )}
          <p className="text-[10px] text-center text-gray-500 uppercase font-black pt-2">
            Match is currently live
          </p>
        </div>
      )}

      {match.status === 'Completed' && (
        <button
          disabled
          className="w-full py-3 border border-dark-border text-gray-500 font-black uppercase tracking-wider cursor-not-allowed"
        >
          Match Ended
        </button>
      )}
    </div>
  );
};

export default TournamentCard;
