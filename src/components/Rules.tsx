import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserX, MonitorOff, AlertTriangle, CheckCircle2, ScrollText } from 'lucide-react';
import Markdown from 'react-markdown';
import { CustomPage, RuleEntry } from '../types';

const iconMap: Record<string, any> = {
  ShieldCheck,
  UserX,
  MonitorOff,
  AlertTriangle,
  ScrollText
};

const Rules = () => {
  const [pageContent, setPageContent] = useState('');
  const [ruleEntries, setRuleEntries] = useState<RuleEntry[]>([]);

  useEffect(() => {
    const savedPages = JSON.parse(localStorage.getItem('ff_pages') || '[]');
    const page = savedPages.find((p: CustomPage) => p.id === 'sys-rules');
    if (page) setPageContent(page.content);

    const savedRules = localStorage.getItem('ff_rules');
    if (savedRules) {
      setRuleEntries(JSON.parse(savedRules));
    } else {
      setRuleEntries([
        {
          id: '1',
          title: 'Fair Play Policy',
          description: 'Use of hacks, scripts, or any external third-party software is strictly prohibited. Violators will be permanently banned.',
          icon: 'ShieldCheck',
          color: 'text-neon-green',
        },
        {
          id: '2',
          title: 'No Emulators',
          description: 'Only mobile players are allowed. Tablet/iPad players are permitted, but emulators are strictly forbidden.',
          icon: 'MonitorOff',
          color: 'text-neon-blue',
        },
        {
          id: '3',
          title: 'Team Coordination',
          description: 'Teaming up with opponents or intentional feeding will result in immediate disqualification for both parties.',
          icon: 'UserX',
          color: 'text-neon-pink',
        },
        {
          id: '4',
          title: 'Reporting Issues',
          description: 'Any disputes must be reported within 15 minutes of match completion with valid video proof.',
          icon: 'AlertTriangle',
          color: 'text-yellow-500',
        },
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
          Tournament <span className="text-neon-green">Rules</span>
        </h2>
        <p className="text-gray-500 uppercase text-xs font-black tracking-widest">
          Strict Guidelines for a Fair Gaming Experience
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {ruleEntries.map((rule) => {
          const IconComponent = iconMap[rule.icon] || ScrollText;
          return (
            <div
              key={rule.id}
              className="p-8 bg-dark-surface border border-dark-border hover:border-neon-green/30 transition-all group"
            >
              <IconComponent className={`w-10 h-10 ${rule.color} mb-6 group-hover:scale-110 transition-transform`} />
              <h3 className="text-2xl font-black uppercase italic mb-4 group-hover:text-neon-green transition-colors">
                {rule.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {rule.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-16 p-8 border border-neon-green/20 bg-neon-green/5 rounded-2xl">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-neon-green shrink-0 mt-1" />
          <div>
            <h4 className="text-xl font-bold uppercase italic mb-2">Registration Confirmation</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              By registering for any tournament, you agree to follow all the rules mentioned above. 
              Management decisions are final and binding. Prize money will be distributed within 
              24-48 hours after match verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;
