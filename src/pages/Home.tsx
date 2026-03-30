import React, { useState, useEffect } from 'react';
import Markdown from 'react-markdown';
import Hero from '../components/Hero';
import TournamentCard from '../components/TournamentCard';
import RegistrationModal from '../components/RegistrationModal';
import { TournamentMatch, Registration, CustomPage } from '../types';

const Home = () => {
  const [matches, setMatches] = useState<TournamentMatch[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<TournamentMatch | null>(null);
  const [pageContent, setPageContent] = useState('');

  useEffect(() => {
    const savedMatches = localStorage.getItem('ff_matches');
    const savedPages = JSON.parse(localStorage.getItem('ff_pages') || '[]');
    const homePage = savedPages.find((p: CustomPage) => p.id === 'sys-home');
    if (homePage) setPageContent(homePage.content);

    if (savedMatches) {
      setMatches(JSON.parse(savedMatches));
    } else {
      // Default matches if none in localStorage
      const defaultMatches: TournamentMatch[] = [
        {
          id: 'M-001',
          title: 'Sunday Showdown',
          status: 'Upcoming',
          entryFee: '$5.00',
          prizePool: '$500.00',
          map: 'Bermuda',
          date: '2026-04-05',
          time: '18:00',
        },
        {
          id: 'M-002',
          title: 'Pro League Qualifiers',
          status: 'Active',
          entryFee: '$10.00',
          prizePool: '$1,200.00',
          map: 'Purgatory',
          date: '2026-03-30',
          time: '20:00',
          roomId: '882910',
          password: 'FFPRO',
        },
        {
          id: 'M-003',
          title: 'Midnight Blitz',
          status: 'Completed',
          entryFee: '$2.00',
          prizePool: '$150.00',
          map: 'Kalahari',
          date: '2026-03-29',
          time: '23:00',
        },
      ];
      setMatches(defaultMatches);
      localStorage.setItem('ff_matches', JSON.stringify(defaultMatches));
    }
  }, []);

  const handleJoin = (match: TournamentMatch) => {
    const user = localStorage.getItem('ff_current_user');
    if (!user) {
      alert('Please login first to register for tournaments!');
      // In a real app, we'd trigger the AuthModal here. 
      // For now, let's just alert.
      return;
    }
    setSelectedMatch(match);
  };

  const handleRegister = (regData: Omit<Registration, 'id' | 'timestamp'>) => {
    const registrations = JSON.parse(localStorage.getItem('ff_registrations') || '[]');
    const newReg: Registration = {
      ...regData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    localStorage.setItem('ff_registrations', JSON.stringify([...registrations, newReg]));
  };

  const activeMatches = matches.filter(m => m.status === 'Active');
  const upcomingMatches = matches.filter(m => m.status === 'Upcoming');
  const completedMatches = matches.filter(m => m.status === 'Completed');

  return (
    <div className="min-h-screen">
      <Hero />

      {pageContent && (
        <section className="max-w-7xl mx-auto px-4 py-12 border-b border-dark-border">
          <div className="prose prose-invert max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:italic prose-headings:tracking-tighter prose-p:text-gray-400 prose-strong:text-neon-green">
            <Markdown>{pageContent}</Markdown>
          </div>
        </section>
      )}

      <section id="tournaments" className="max-w-7xl mx-auto px-4 py-20">
        <div className="mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">
            Active <span className="text-neon-green">Matches</span>
          </h2>
          <div className="w-20 h-1 bg-neon-green" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {activeMatches.length > 0 ? (
            activeMatches.map(match => (
              <TournamentCard key={match.id} match={match} onJoin={handleJoin} />
            ))
          ) : (
            <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic">
              No active matches at the moment.
            </p>
          )}
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">
            Upcoming <span className="text-neon-blue">Tournaments</span>
          </h2>
          <div className="w-20 h-1 bg-neon-blue" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {upcomingMatches.length > 0 ? (
            upcomingMatches.map(match => (
              <TournamentCard key={match.id} match={match} onJoin={handleJoin} />
            ))
          ) : (
            <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic">
              Check back later for new tournaments.
            </p>
          )}
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">
            Recent <span className="text-gray-500">Results</span>
          </h2>
          <div className="w-20 h-1 bg-gray-500" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {completedMatches.length > 0 ? (
            completedMatches.map(match => (
              <TournamentCard key={match.id} match={match} onJoin={handleJoin} />
            ))
          ) : (
            <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic">
              No completed matches yet.
            </p>
          )}
        </div>
      </section>

      <RegistrationModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
        onSubmit={handleRegister}
      />
    </div>
  );
};

export default Home;
