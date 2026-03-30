import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Users } from 'lucide-react';
import Markdown from 'react-markdown';
import { CustomPage, LeaderboardEntry } from '../types';

const Leaderboard = () => {
  const [pageContent, setPageContent] = useState('');
  const [topPlayers, setTopPlayers] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const savedPages = JSON.parse(localStorage.getItem('ff_pages') || '[]');
    const page = savedPages.find((p: CustomPage) => p.id === 'sys-leaderboard');
    if (page) setPageContent(page.content);

    const savedLeaderboard = localStorage.getItem('ff_leaderboard');
    if (savedLeaderboard) {
      setTopPlayers(JSON.parse(savedLeaderboard));
    } else {
      // Fallback to defaults if not in admin yet
      setTopPlayers([
        { id: '1', rank: 1, name: 'ShadowSlayer', kills: 142, wins: 12, points: 2450 },
        { id: '2', rank: 2, name: 'StormBringer', kills: 128, wins: 10, points: 2100 },
        { id: '3', rank: 3, name: 'ViperKing', kills: 115, wins: 8, points: 1850 },
        { id: '4', rank: 4, name: 'GhostRider', kills: 98, wins: 7, points: 1600 },
        { id: '5', rank: 5, name: 'BlazeFury', kills: 85, wins: 6, points: 1450 },
        { id: '6', rank: 6, name: 'NightWolf', kills: 72, wins: 5, points: 1200 },
        { id: '7', rank: 7, name: 'IronFist', kills: 65, wins: 4, points: 1050 },
        { id: '8', rank: 8, name: 'ThunderBolt', kills: 58, wins: 3, points: 900 },
      ]);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      {pageContent && (
        <div className="mb-16 border-b border-dark-border pb-12">
          <div className="prose prose-invert max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:italic prose-headings:tracking-tighter prose-p:text-gray-400 prose-strong:text-neon-green">
            <Markdown>{pageContent}</Markdown>
          </div>
        </div>
      )}

      <div className="text-center mb-16">
        <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
          Global <span className="text-neon-green">Leaderboard</span>
        </h2>
        <p className="text-gray-500 uppercase text-xs font-black tracking-widest">
          Season 1 Rankings • Updated Daily
        </p>
      </div>

      <div className="bg-dark-surface border border-dark-border overflow-hidden">
        <div className="grid grid-cols-4 p-4 border-b border-dark-border bg-dark-bg/50 text-[10px] font-black uppercase tracking-widest text-gray-500">
          <span>Rank</span>
          <span>Player</span>
          <span className="text-center">Kills</span>
          <span className="text-right">Points</span>
        </div>

        <div className="divide-y divide-dark-border">
          {topPlayers.sort((a, b) => a.rank - b.rank).map((player) => (
            <div
              key={player.id}
              className="grid grid-cols-4 p-6 items-center hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-3">
                {player.rank === 1 && <Trophy className="w-5 h-5 text-neon-green" />}
                {player.rank === 2 && <Medal className="w-5 h-5 text-neon-blue" />}
                {player.rank === 3 && <Medal className="w-5 h-5 text-neon-pink" />}
                <span className="font-mono font-bold text-lg">{player.rank}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-dark-bg border border-dark-border overflow-hidden hidden sm:block">
                  {player.imageUrl ? (
                    <img src={player.imageUrl} alt={player.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700">
                      <Users className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg group-hover:text-neon-green transition-colors">
                    {player.name}
                  </span>
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
                    {player.wins} Wins
                  </span>
                </div>
              </div>
              <div className="text-center font-mono font-bold text-lg text-neon-blue">
                {player.kills}
              </div>
              <div className="text-right font-mono font-bold text-lg text-neon-green">
                {player.points}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
