/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Profile from './pages/Profile';
import Leaderboard from './components/Leaderboard';
import Rules from './components/Rules';
import { CustomPage, FooterConfig } from './types';
import Markdown from 'react-markdown';

const DynamicPage = () => {
  const location = useLocation();
  const [content, setContent] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    const pages: CustomPage[] = JSON.parse(localStorage.getItem('ff_pages') || '[]');
    const page = pages.find(p => p.path === location.pathname);
    if (page) {
      setContent(page.content);
      setName(page.name);
    }
  }, [location]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-8 border-b border-dark-border pb-4">
        {name}
      </h1>
      <div className="prose prose-invert max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:italic prose-headings:tracking-tighter prose-p:text-gray-400 prose-strong:text-neon-green">
        <Markdown>{content}</Markdown>
      </div>
    </div>
  );
};

export default function App() {
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [footerConfig, setFooterConfig] = useState<FooterConfig>({
    copyright: '© 2026 Free Fire Tournament Hub. All Rights Reserved.',
    links: [
      { label: 'Privacy Policy', url: '#' },
      { label: 'Terms of Service', url: '#' },
      { label: 'Contact Us', url: '#' },
    ]
  });

  useEffect(() => {
    const loadData = () => {
      const savedPages = JSON.parse(localStorage.getItem('ff_pages') || '[]');
      const savedFooter = JSON.parse(localStorage.getItem('ff_footer_config') || 'null');
      
      // Migration: Update "Admin Mizanur" to "Admin Panel" in navigation
      const savedNav = localStorage.getItem('ff_nav_items');
      if (savedNav) {
        try {
          const navItems = JSON.parse(savedNav);
          let updated = false;
          const newNav = navItems.map((item: any) => {
            if (item.label === 'Admin Mizanur') {
              updated = true;
              return { ...item, label: 'Admin Panel' };
            }
            return item;
          });
          if (updated) {
            localStorage.setItem('ff_nav_items', JSON.stringify(newNav));
            window.dispatchEvent(new Event('storage'));
          }
        } catch (e) {
          console.error('Failed to migrate nav items', e);
        }
      }

      setPages(savedPages);
      if (savedFooter) setFooterConfig(savedFooter);
    };
    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-dark-bg text-white selection:bg-neon-green selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tournaments" element={<Home />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/profile" element={<Profile />} />
            {pages.filter(p => !p.isSystem).map(page => (
              <Route key={page.id} path={page.path} element={<DynamicPage />} />
            ))}
          </Routes>
        </main>
        
        <footer className="py-12 border-t border-dark-border mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <span className="text-xl font-bold tracking-tighter uppercase italic">
                FF <span className="text-neon-green">Hub</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 uppercase font-black tracking-widest mb-4">
              {footerConfig.copyright}
            </p>
            <div className="flex justify-center space-x-6 text-[10px] text-gray-600 uppercase font-black tracking-widest mb-4">
              {footerConfig.links.map((link, index) => (
                <a key={index} href={link.url} className="hover:text-neon-green transition-colors">{link.label}</a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
