import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swords, Trophy, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroConfig } from '../types';
import { cn } from '../lib/utils';

const Hero = () => {
  const [config, setConfig] = useState<HeroConfig>({
    title: 'Dominate the',
    highlightText: 'Free Fire Arena',
    subtitle: 'Join the most competitive Free Fire tournaments. Win massive prize pools, gain recognition, and climb the global leaderboard.',
    joinButtonText: 'Join Tournament',
    leaderboardButtonText: 'View Leaderboard',
    stats: [
      { label: 'Prizes Won', value: '$10,000+' },
      { label: 'Active Players', value: '5,000+' },
      { label: 'Tournaments', value: '200+' },
    ]
  });

  useEffect(() => {
    const savedConfig = localStorage.getItem('ff_hero_config');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  }, []);

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-dark-bg">
      {/* Background Image if exists */}
      {config.backgroundImage && (
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{ 
            backgroundImage: `url(${config.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
      )}
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-neon-green uppercase border border-neon-green/30 bg-neon-green/5 rounded-full">
            The Ultimate Battleground
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.9] mb-8">
            {config.title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue neon-text-green">
              {config.highlightText}
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-12 leading-relaxed whitespace-pre-wrap">
            {config.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/tournaments"
              className="group relative px-8 py-4 bg-neon-green text-black font-black text-lg uppercase tracking-wider transition-all hover:scale-105 neon-glow-green"
            >
              <span className="relative z-10 flex items-center gap-2">
                {config.joinButtonText} <Swords className="w-5 h-5" />
              </span>
            </Link>
            <Link
              to="/leaderboard"
              className="px-8 py-4 border-2 border-dark-border text-white font-black text-lg uppercase tracking-wider hover:border-neon-blue hover:text-neon-blue transition-all"
            >
              {config.leaderboardButtonText}
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {config.stats?.map((stat, index) => {
              const Icon = index === 0 ? Trophy : index === 1 ? Users : Swords;
              const color = index === 0 ? "text-neon-green" : index === 1 ? "text-neon-blue" : "text-neon-pink";
              return (
                <div key={index} className={cn("flex flex-col items-center", index === 2 && "hidden md:flex")}>
                  <Icon className={cn("w-8 h-8 mb-2", color)} />
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
