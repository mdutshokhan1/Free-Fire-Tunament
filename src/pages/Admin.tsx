import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Edit, Edit2, Users, LayoutDashboard, Lock, LogOut, Check, X, Wallet, ArrowUpCircle, ArrowDownCircle, Download, Upload, CheckCircle2, XCircle, AlertCircle, FileText, Settings, HelpCircle, Info, Globe, Trophy, Swords, BarChart3, ScrollText } from 'lucide-react';
import { TournamentMatch, Registration, User, DepositRequest, WithdrawRequest, CustomPage, LeaderboardEntry, RuleEntry, HeroConfig, NavMenuItem, FooterConfig } from '../types';
import { cn } from '../lib/utils';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('ff_admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [matches, setMatches] = useState<TournamentMatch[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [rules, setRules] = useState<RuleEntry[]>([]);
  const [heroConfig, setHeroConfig] = useState<HeroConfig>({
    title: 'Dominate the',
    subtitle: 'Join the most competitive Free Fire tournaments. Win massive prize pools, gain recognition, and climb the global leaderboard.',
    highlightText: 'Free Fire Arena',
    joinButtonText: 'Join Tournament',
    leaderboardButtonText: 'View Leaderboard',
    stats: [
      { label: 'Prizes Won', value: '$10,000+' },
      { label: 'Active Players', value: '5,000+' },
      { label: 'Tournaments', value: '200+' },
    ]
  });
  const [navMenuItems, setNavMenuItems] = useState<NavMenuItem[]>([]);
  const [showAddNav, setShowAddNav] = useState(false);
  const [editingNav, setEditingNav] = useState<NavMenuItem | null>(null);
  const [showAddMatch, setShowAddMatch] = useState(false);
  const [showAddLeaderboard, setShowAddLeaderboard] = useState(false);
  const [showAddRule, setShowAddRule] = useState(false);
  const [editingLeaderboard, setEditingLeaderboard] = useState<LeaderboardEntry | null>(null);
  const [editingRule, setEditingRule] = useState<RuleEntry | null>(null);
  const [showAddPage, setShowAddPage] = useState(false);
  const [editingPage, setEditingPage] = useState<CustomPage | null>(null);
  const [activeTab, setActiveTab] = useState<'matches' | 'registrations' | 'users' | 'deposits' | 'withdrawals' | 'pages' | 'hero' | 'leaderboard' | 'rules' | 'navigation' | 'footer'>('matches');
  const [footerConfig, setFooterConfig] = useState<FooterConfig>({
    copyright: '© 2026 Free Fire Tournament Hub. All Rights Reserved.',
    links: [
      { label: 'Privacy Policy', url: '#' },
      { label: 'Terms of Service', url: '#' },
      { label: 'Contact Us', url: '#' },
    ]
  });
  const [loginError, setLoginError] = useState('');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [deposits, setDeposits] = useState<DepositRequest[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawRequest[]>([]);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    isWarning?: boolean;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });
  const [balanceModal, setBalanceModal] = useState<{ isOpen: boolean; userId: string; type: 'add' | 'deduct' | 'set'; amount: string }>({
    isOpen: false,
    userId: '',
    type: 'add',
    amount: '',
  });
  const [newMatch, setNewMatch] = useState<Partial<TournamentMatch>>({
    status: 'Upcoming',
    map: 'Bermuda',
  });

  useEffect(() => {
    const savedMatches = localStorage.getItem('ff_matches');
    const savedRegs = localStorage.getItem('ff_registrations');
    const savedUsers = localStorage.getItem('ff_users');
    const savedDeposits = localStorage.getItem('ff_deposits');
    const savedWithdrawals = localStorage.getItem('ff_withdraws');
    const savedPages = localStorage.getItem('ff_pages');
    const savedLeaderboard = localStorage.getItem('ff_leaderboard');
    const savedRules = localStorage.getItem('ff_rules');
    const savedHero = localStorage.getItem('ff_hero_config');
    const savedNav = localStorage.getItem('ff_nav_items');
    const savedFooter = localStorage.getItem('ff_footer_config');

    if (savedMatches) setMatches(JSON.parse(savedMatches));
    if (savedRegs) setRegistrations(JSON.parse(savedRegs));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedDeposits) setDeposits(JSON.parse(savedDeposits));
    if (savedWithdrawals) setWithdrawals(JSON.parse(savedWithdrawals));
    if (savedHero) setHeroConfig(JSON.parse(savedHero));
    if (savedFooter) {
      setFooterConfig(JSON.parse(savedFooter));
    } else {
      const defaultFooter: FooterConfig = {
        copyright: '© 2026 Free Fire Tournament Hub. All Rights Reserved.',
        links: [
          { label: 'Privacy Policy', url: '#' },
          { label: 'Terms of Service', url: '#' },
          { label: 'Contact Us', url: '#' },
        ]
      };
      saveFooterConfig(defaultFooter);
    }
    
    if (savedNav) {
      const nav = JSON.parse(savedNav);
      // Auto-sync missing pages to nav
      if (savedPages) {
        const pgs = JSON.parse(savedPages) as CustomPage[];
        const customPages = pgs.filter(p => !p.isSystem);
        let navUpdated = false;
        const updatedNav = [...nav];
        
        customPages.forEach(pg => {
          if (!updatedNav.find(item => item.id === pg.id)) {
            updatedNav.push({
              id: pg.id,
              label: pg.name,
              path: pg.path,
              icon: pg.icon,
              order: updatedNav.length
            });
            navUpdated = true;
          }
        });
        
        if (navUpdated) {
          saveNavItems(updatedNav);
        } else {
          setNavMenuItems(nav);
        }
      } else {
        setNavMenuItems(nav);
      }
    } else {
      const defaultNav: NavMenuItem[] = [
        { id: '1', label: 'Home', path: '/', icon: 'Home', order: 0 },
        { id: '2', label: 'Tournaments', path: '/tournaments', icon: 'Swords', order: 1 },
        { id: '3', label: 'Leaderboard', path: '/leaderboard', icon: 'BarChart3', order: 2 },
        { id: '4', label: 'Rules', path: '/rules', icon: 'ScrollText', order: 3 },
        { id: '5', label: 'Admin Panel', path: '/admin', icon: 'LayoutDashboard', order: 4 },
      ];
      saveNavItems(defaultNav);
    }
    
    if (savedLeaderboard) {
      setLeaderboard(JSON.parse(savedLeaderboard));
    } else {
      const defaultLeaderboard: LeaderboardEntry[] = [
        { id: '1', rank: 1, name: 'ShadowSlayer', kills: 142, wins: 12, points: 2450 },
        { id: '2', rank: 2, name: 'StormBringer', kills: 128, wins: 10, points: 2100 },
        { id: '3', rank: 3, name: 'ViperKing', kills: 115, wins: 8, points: 1850 },
      ];
      saveLeaderboard(defaultLeaderboard);
    }

    if (savedRules) {
      setRules(JSON.parse(savedRules));
    } else {
      const defaultRules: RuleEntry[] = [
        { id: '1', title: 'Fair Play Policy', description: 'Use of hacks, scripts, or any external third-party software is strictly prohibited. Violators will be permanently banned.', icon: 'ShieldCheck', color: 'text-neon-green' },
        { id: '2', title: 'No Emulators', description: 'Only mobile players are allowed. Tablet/iPad players are permitted, but emulators are strictly forbidden.', icon: 'MonitorOff', color: 'text-neon-blue' },
      ];
      saveRules(defaultRules);
    }

    if (savedPages) {
      setPages(JSON.parse(savedPages));
    } else {
      // Initialize system pages
      const systemPages: CustomPage[] = [
        { id: 'sys-home', name: 'Home', path: '/', content: '# Welcome to Free Fire Tournaments\n\nJoin the most competitive matches and win big!', icon: 'LayoutDashboard', isSystem: true },
        { id: 'sys-tournaments', name: 'Tournaments', path: '/tournaments', content: '# Active Tournaments\n\nCheck out our latest matches and register now!', icon: 'Trophy', isSystem: true },
        { id: 'sys-leaderboard', name: 'Leaderboard', path: '/leaderboard', content: '# Top Players\n\nSee who is dominating the battlefield.', icon: 'BarChart3', isSystem: true },
        { id: 'sys-rules', name: 'Rules', path: '/rules', content: '# Tournament Rules\n\n1. No hacks allowed.\n2. Be on time.\n3. Respect other players.', icon: 'ScrollText', isSystem: true },
      ];
      savePages(systemPages);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === 'Hossain76653478') {
      setIsAuthenticated(true);
      sessionStorage.setItem('ff_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Incorrect Password!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('ff_admin_auth');
  };

  const saveMatches = (updatedMatches: TournamentMatch[]) => {
    setMatches(updatedMatches);
    localStorage.setItem('ff_matches', JSON.stringify(updatedMatches));
  };

  const saveRegistrations = (updatedRegs: Registration[]) => {
    setRegistrations(updatedRegs);
    localStorage.setItem('ff_registrations', JSON.stringify(updatedRegs));
  };

  const saveUsers = (updatedUsers: User[]) => {
    setUsers(updatedUsers);
    localStorage.setItem('ff_users', JSON.stringify(updatedUsers));
  };

  const saveLeaderboard = (updatedLeaderboard: LeaderboardEntry[]) => {
    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('ff_leaderboard', JSON.stringify(updatedLeaderboard));
    window.dispatchEvent(new Event('storage'));
  };

  const saveRules = (updatedRules: RuleEntry[]) => {
    setRules(updatedRules);
    localStorage.setItem('ff_rules', JSON.stringify(updatedRules));
    window.dispatchEvent(new Event('storage'));
  };

  const saveHeroConfig = (updatedHero: HeroConfig) => {
    setHeroConfig(updatedHero);
    localStorage.setItem('ff_hero_config', JSON.stringify(updatedHero));
    window.dispatchEvent(new Event('storage'));
  };

  const saveFooterConfig = (config: FooterConfig) => {
    setFooterConfig(config);
    localStorage.setItem('ff_footer_config', JSON.stringify(config));
    window.dispatchEvent(new Event('storage'));
  };

  const savePages = (updatedPages: CustomPage[]) => {
    setPages(updatedPages);
    localStorage.setItem('ff_pages', JSON.stringify(updatedPages));
    window.dispatchEvent(new Event('storage'));
  };

  const saveNavItems = (items: NavMenuItem[]) => {
    setNavMenuItems(items);
    localStorage.setItem('ff_nav_items', JSON.stringify(items));
    window.dispatchEvent(new Event('storage'));
  };

  const addNavMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNav) return;

    let updatedNav: NavMenuItem[];
    if (editingNav.id) {
      updatedNav = navMenuItems.map(item => item.id === editingNav.id ? editingNav : item);
    } else {
      const newItem = { ...editingNav, id: Date.now().toString(), order: navMenuItems.length };
      updatedNav = [...navMenuItems, newItem];
    }

    saveNavItems(updatedNav);
    setShowAddNav(false);
    setEditingNav(null);
  };

  const deleteNavItem = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Menu Item',
      message: 'Are you sure you want to delete this navigation item?',
      isWarning: true,
      onConfirm: () => {
        const updatedNav = navMenuItems.filter(item => item.id !== id);
        saveNavItems(updatedNav);
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const resetNavigation = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Reset Navigation',
      message: 'Are you sure you want to reset the navigation menu to defaults? This will restore the Admin link if it was deleted.',
      isWarning: true,
      onConfirm: () => {
        const defaultNav: NavMenuItem[] = [
          { id: '1', label: 'Home', path: '/', icon: 'Home', order: 0 },
          { id: '2', label: 'Tournaments', path: '/tournaments', icon: 'Swords', order: 1 },
          { id: '3', label: 'Leaderboard', path: '/leaderboard', icon: 'BarChart3', order: 2 },
          { id: '4', label: 'Rules', path: '/rules', icon: 'ScrollText', order: 3 },
          { id: '5', label: 'Admin Panel', path: '/admin', icon: 'LayoutDashboard', order: 4 },
        ];
        saveNavItems(defaultNav);
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const addMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMatch.id) {
      // Update existing match
      saveMatches(matches.map(m => m.id === newMatch.id ? newMatch as TournamentMatch : m));
    } else {
      // Add new match
      const match: TournamentMatch = {
        ...newMatch as TournamentMatch,
        id: `M-${Math.floor(100 + Math.random() * 900)}`,
      };
      saveMatches([...matches, match]);
    }
    setShowAddMatch(false);
    setNewMatch({ status: 'Upcoming', map: 'Bermuda' });
  };

  const deleteMatch = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Match',
      message: 'Are you sure you want to delete this match?',
      isWarning: true,
      onConfirm: () => {
        setMatches(prev => {
          const updated = prev.filter(m => m.id !== id);
          localStorage.setItem('ff_matches', JSON.stringify(updated));
          return updated;
        });
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const updateMatchStatus = (id: string, status: TournamentMatch['status']) => {
    saveMatches(matches.map(m => m.id === id ? { ...m, status } : m));
  };

  const updateRoomDetails = (id: string, roomId: string, password: string) => {
    saveMatches(matches.map(m => m.id === id ? { ...m, roomId, password } : m));
  };

  const addLeaderboardEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeaderboard) return;
    
    if (editingLeaderboard.id) {
      saveLeaderboard(leaderboard.map(entry => entry.id === editingLeaderboard.id ? editingLeaderboard : entry));
    } else {
      const newEntry: LeaderboardEntry = {
        ...editingLeaderboard,
        id: Math.random().toString(36).substr(2, 9),
      };
      saveLeaderboard([...leaderboard, newEntry]);
    }
    setShowAddLeaderboard(false);
    setEditingLeaderboard(null);
  };

  const deleteLeaderboardEntry = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Entry',
      message: 'Are you sure you want to delete this leaderboard entry?',
      isWarning: true,
      onConfirm: () => {
        saveLeaderboard(leaderboard.filter(entry => entry.id !== id));
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const addRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRule) return;
    
    if (editingRule.id) {
      saveRules(rules.map(rule => rule.id === editingRule.id ? editingRule : rule));
    } else {
      const newRule: RuleEntry = {
        ...editingRule,
        id: Math.random().toString(36).substr(2, 9),
      };
      saveRules([...rules, newRule]);
    }
    setShowAddRule(false);
    setEditingRule(null);
  };

  const deleteRule = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Rule',
      message: 'Are you sure you want to delete this rule?',
      isWarning: true,
      onConfirm: () => {
        saveRules(rules.filter(rule => rule.id !== id));
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const updateHero = (e: React.FormEvent) => {
    e.preventDefault();
    saveHeroConfig(heroConfig);
    alert('Hero Section Updated!');
  };

  const updateRegistrationStatus = (id: string, status: Registration['status']) => {
    const updated = registrations.map(r => r.id === id ? { ...r, status } : r);
    saveRegistrations(updated);

    // If approved, ensure user exists and maybe update something
    if (status === 'Approved') {
      const reg = registrations.find(r => r.id === id);
      if (reg) {
        const userExists = users.find(u => u.uid === reg.uid);
        if (!userExists) {
          const newUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            ign: reg.ign,
            uid: reg.uid,
            phone: reg.phone,
            balance: 0,
            timestamp: Date.now(),
          };
          saveUsers([...users, newUser]);
        }
      }
    }
  };

  const deleteRegistration = (id: string) => {
    const reg = registrations.find(r => r.id === id);
    if (!reg) return;

    setConfirmModal({
      isOpen: true,
      title: 'Delete Payment Record',
      message: `Delete registration for "${reg.ign}" (UID: ${reg.uid})? This will remove their payment record for match ${reg.matchId}.`,
      isWarning: true,
      onConfirm: () => {
        setRegistrations(prev => {
          const updated = prev.filter(r => r.id !== id);
          localStorage.setItem('ff_registrations', JSON.stringify(updated));
          return updated;
        });
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleDepositAction = (id: string, status: 'Approved' | 'Rejected') => {
    const deposit = deposits.find(d => d.id === id);
    if (!deposit || deposit.status !== 'Pending') return;

    const updatedDeposits = deposits.map(d => d.id === id ? { ...d, status } : d);
    setDeposits(updatedDeposits);
    localStorage.setItem('ff_deposits', JSON.stringify(updatedDeposits));

    if (status === 'Approved') {
      const updatedUsers = users.map(u => {
        if (u.uid === deposit.uid) {
          return { ...u, balance: u.balance + deposit.amount };
        }
        return u;
      });
      setUsers(updatedUsers);
      localStorage.setItem('ff_users', JSON.stringify(updatedUsers));
      
      const currentUser = localStorage.getItem('ff_current_user');
      if (currentUser) {
        const parsed = JSON.parse(currentUser);
        if (parsed.uid === deposit.uid) {
          localStorage.setItem('ff_current_user', JSON.stringify({ ...parsed, balance: parsed.balance + deposit.amount }));
          window.dispatchEvent(new Event('storage'));
        }
      }
    }
  };

  const handleWithdrawAction = (id: string, status: 'Approved' | 'Rejected') => {
    const withdraw = withdrawals.find(w => w.id === id);
    if (!withdraw || withdraw.status !== 'Pending') return;

    const updatedWithdrawals = withdrawals.map(w => w.id === id ? { ...w, status } : w);
    setWithdrawals(updatedWithdrawals);
    localStorage.setItem('ff_withdraws', JSON.stringify(updatedWithdrawals));

    if (status === 'Rejected') {
      const refundAmount = withdraw.amount + 5;
      const updatedUsers = users.map(u => {
        if (u.uid === withdraw.uid) {
          return { ...u, balance: u.balance + refundAmount };
        }
        return u;
      });
      setUsers(updatedUsers);
      localStorage.setItem('ff_users', JSON.stringify(updatedUsers));

      const currentUser = localStorage.getItem('ff_current_user');
      if (currentUser) {
        const parsed = JSON.parse(currentUser);
        if (parsed.uid === withdraw.uid) {
          localStorage.setItem('ff_current_user', JSON.stringify({ ...parsed, balance: parsed.balance + refundAmount }));
          window.dispatchEvent(new Event('storage'));
        }
      }
    }
  };

  const deleteDeposit = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Deposit Request',
      message: 'Are you sure you want to delete this deposit request?',
      isWarning: true,
      onConfirm: () => {
        setDeposits(prev => {
          const updated = prev.filter(d => d.id !== id);
          localStorage.setItem('ff_deposits', JSON.stringify(updated));
          return updated;
        });
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const deleteWithdraw = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Withdraw Request',
      message: 'Are you sure you want to delete this withdraw request?',
      isWarning: true,
      onConfirm: () => {
        setWithdrawals(prev => {
          const updated = prev.filter(w => w.id !== id);
          localStorage.setItem('ff_withdraws', JSON.stringify(updated));
          return updated;
        });
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const updateBalance = (userId: string, amount: number, isSet: boolean = false) => {
    const updated = users.map(u => {
      if (u.id === userId) {
        const newBalance = isSet ? Math.max(0, amount) : Math.max(0, u.balance + amount);
        const newUser = { ...u, balance: newBalance };
        // Sync with currentUser if it's the same user
        const currentUser = localStorage.getItem('ff_current_user');
        if (currentUser) {
          const parsed = JSON.parse(currentUser);
          if (parsed.id === userId) {
            localStorage.setItem('ff_current_user', JSON.stringify(newUser));
            window.dispatchEvent(new Event('storage'));
          }
        }
        return newUser;
      }
      return u;
    });
    saveUsers(updated);
    setBalanceModal({ ...balanceModal, isOpen: false, amount: '' });
  };

  const addPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;
    
    if (editingPage.id) {
      // Edit
      const updatedPages = pages.map(p => p.id === editingPage.id ? editingPage : p);
      savePages(updatedPages);
      
      // Update menu item if exists
      const updatedNav = navMenuItems.map(item => {
        if (item.id === editingPage.id) {
          return {
            ...item,
            label: editingPage.name,
            path: editingPage.path,
            icon: editingPage.icon
          };
        }
        return item;
      });
      saveNavItems(updatedNav);
    } else {
      // Add
      const newPage: CustomPage = {
        ...editingPage,
        id: `P-${Math.floor(100 + Math.random() * 900)}`,
        isSystem: false,
      };
      savePages([...pages, newPage]);
      
      // Add to menu
      const newNavItem: NavMenuItem = {
        id: newPage.id,
        label: newPage.name,
        path: newPage.path,
        icon: newPage.icon,
        order: navMenuItems.length
      };
      saveNavItems([...navMenuItems, newNavItem]);
    }
    setShowAddPage(false);
    setEditingPage(null);
  };

  const deletePage = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Page',
      message: 'Are you sure you want to delete this page? This will also remove it from the menu.',
      isWarning: true,
      onConfirm: () => {
        savePages(pages.filter(p => p.id !== id));
        // Also remove from menu
        saveNavItems(navMenuItems.filter(item => item.id !== id));
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const deleteUser = (id: string) => {
    const userToDelete = users.find(u => u.id === id);
    if (!userToDelete) return;

    setConfirmModal({
      isOpen: true,
      title: 'Delete User',
      message: `Are you sure you want to delete user "${userToDelete.ign}"? This will also remove all their tournament registrations and payment records.`,
      isWarning: true,
      onConfirm: () => {
        // Remove user
        setUsers(prev => {
          const updated = prev.filter(u => u.id !== id);
          localStorage.setItem('ff_users', JSON.stringify(updated));
          return updated;
        });
        
        // Remove associated registrations
        setRegistrations(prev => {
          const updated = prev.filter(r => r.uid !== userToDelete.uid);
          localStorage.setItem('ff_registrations', JSON.stringify(updated));
          return updated;
        });
        
        // Logout if the deleted user is currently logged in
        const currentUser = localStorage.getItem('ff_current_user');
        if (currentUser) {
          const parsed = JSON.parse(currentUser);
          if (parsed.id === id) {
            localStorage.removeItem('ff_current_user');
            window.dispatchEvent(new Event('storage'));
          }
        }
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const clearAllMatches = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Clear All Matches',
      message: 'Are you sure you want to delete ALL matches? This action cannot be undone.',
      isWarning: true,
      onConfirm: () => {
        setMatches([]);
        localStorage.setItem('ff_matches', JSON.stringify([]));
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const clearAllRegistrations = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Clear All Payments',
      message: 'Are you sure you want to delete ALL payment records? This action cannot be undone.',
      isWarning: true,
      onConfirm: () => {
        setConfirmModal({
          isOpen: true,
          title: 'FINAL WARNING',
          message: 'This will wipe the entire payment verification list. Proceed?',
          isWarning: true,
          onConfirm: () => {
            setRegistrations([]);
            localStorage.setItem('ff_registrations', JSON.stringify([]));
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
          }
        });
      }
    });
  };

  const clearAllUsers = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Wipe User Database',
      message: 'Are you sure you want to delete ALL users? This will also wipe all their registrations and balances.',
      isWarning: true,
      onConfirm: () => {
        setConfirmModal({
          isOpen: true,
          title: 'FINAL WARNING',
          message: 'This will completely reset the user database. Proceed?',
          isWarning: true,
          onConfirm: () => {
            setUsers([]);
            setRegistrations([]);
            localStorage.setItem('ff_users', JSON.stringify([]));
            localStorage.setItem('ff_registrations', JSON.stringify([]));
            localStorage.removeItem('ff_current_user');
            window.dispatchEvent(new Event('storage'));
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
          }
        });
      }
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md p-8 bg-dark-surface border border-dark-border">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-neon-blue/10 rounded-full">
              <Lock className="w-10 h-10 text-neon-blue" />
            </div>
          </div>
          <h2 className="text-3xl font-black uppercase italic text-center mb-8">
            Admin <span className="text-neon-blue">Access</span>
          </h2>
          <form onSubmit={handleLogin} className="space-y-6">
            {loginError && (
              <div className="p-3 bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-[10px] font-black uppercase tracking-widest text-center">
                {loginError}
              </div>
            )}
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark-bg border border-dark-border py-4 px-4 text-white focus:outline-none focus:border-neon-blue transition-all"
            />
            <button
              type="submit"
              className="w-full py-4 bg-neon-blue text-black font-black uppercase tracking-wider hover:bg-neon-blue/90 transition-all neon-glow-blue"
            >
              Unlock Dashboard
            </button>
            <div className="text-center">
              <Link to="/" className="text-xs text-gray-500 uppercase font-black tracking-widest hover:text-white transition-colors">
                Back to Home
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-neon-blue/10 rounded-lg">
            <LayoutDashboard className="w-8 h-8 text-neon-blue" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter">
              Admin <span className="text-neon-blue">Panel</span>
            </h1>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
              Manage Matches, Payments & Users
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-dark-surface border border-dark-border p-1">
            <button
              onClick={() => setActiveTab('matches')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'matches' ? "bg-neon-blue text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Matches
            </button>
            <button
              onClick={() => setActiveTab('registrations')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'registrations' ? "bg-neon-pink text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Payments
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'users' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('deposits')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'deposits' ? "bg-neon-blue text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Deposits
            </button>
            <button
              onClick={() => setActiveTab('withdrawals')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'withdrawals' ? "bg-neon-pink text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Withdrawals
            </button>
            <button
              onClick={() => setActiveTab('pages')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'pages' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Pages
            </button>
            <button
              onClick={() => setActiveTab('hero')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'hero' ? "bg-neon-blue text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Hero
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'leaderboard' ? "bg-neon-pink text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Leaderboard
            </button>
            <button
              onClick={() => setActiveTab('rules')}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === 'rules' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white"
              )}
            >
              Rules
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 border border-dark-border text-gray-400 hover:text-white hover:border-white transition-all"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {activeTab === 'matches' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Tournament Matches</h2>
            <div className="flex gap-4">
              {matches.length > 0 && (
                <button
                  onClick={clearAllMatches}
                  className="flex items-center gap-2 px-4 py-2 border border-neon-pink/50 text-neon-pink font-black text-[10px] uppercase tracking-wider hover:bg-neon-pink/10 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> Clear All
                </button>
              )}
              <button
                onClick={() => {
                  setNewMatch({ status: 'Upcoming', map: 'Bermuda' });
                  setShowAddMatch(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-neon-green text-black font-black text-xs uppercase tracking-wider hover:bg-neon-green/90 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Match
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {matches.map((match) => (
              <div key={match.id} className="p-6 bg-dark-surface border border-dark-border group">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-gray-500">{match.id}</span>
                      <h3 className="text-xl font-bold uppercase">{match.title}</h3>
                    </div>
                    <div className="flex gap-4 text-[10px] text-gray-500 uppercase font-black">
                      <span>{match.map}</span>
                      <span>{match.date} @ {match.time}</span>
                      <span>{match.entryFee}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setNewMatch(match);
                        setShowAddMatch(true);
                      }}
                      className="p-2 border border-dark-border text-gray-500 hover:text-neon-blue hover:border-neon-blue transition-all"
                      title="Edit Match"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <select
                      value={match.status}
                      onChange={(e) => updateMatchStatus(match.id, e.target.value as any)}
                      className="bg-dark-bg border border-dark-border text-[10px] font-black uppercase px-2 py-1 focus:outline-none focus:border-neon-blue"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <button
                      onClick={() => deleteMatch(match.id)}
                      className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {match.status === 'Active' && (
                  <div className="grid grid-cols-2 gap-4 p-4 bg-dark-bg border border-neon-green/20">
                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase font-black mb-1">Room ID</label>
                      <input
                        type="text"
                        defaultValue={match.roomId}
                        onBlur={(e) => updateRoomDetails(match.id, e.target.value, match.password || '')}
                        className="w-full bg-transparent border-b border-dark-border py-1 font-mono font-bold text-neon-green focus:outline-none focus:border-neon-green"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase font-black mb-1">Password</label>
                      <input
                        type="text"
                        defaultValue={match.password}
                        onBlur={(e) => updateRoomDetails(match.id, match.roomId || '', e.target.value)}
                        className="w-full bg-transparent border-b border-dark-border py-1 font-mono font-bold text-neon-green focus:outline-none focus:border-neon-green"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'registrations' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Payment Verification</h2>
            {registrations.length > 0 && (
              <button
                onClick={clearAllRegistrations}
                className="flex items-center gap-2 px-4 py-2 border border-neon-pink/50 text-neon-pink font-black text-[10px] uppercase tracking-wider hover:bg-neon-pink/10 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Clear All Payments
              </button>
            )}
          </div>
          <div className="grid gap-4">
            {registrations.length > 0 ? (
              registrations.map((reg) => (
                <div key={reg.id} className="p-6 bg-dark-surface border border-dark-border flex flex-wrap items-center justify-between gap-6">
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={cn(
                        "px-2 py-0.5 text-[8px] font-black uppercase tracking-widest border rounded-full",
                        reg.status === 'Pending' ? "text-yellow-500 border-yellow-500/30" :
                        reg.status === 'Approved' ? "text-neon-green border-neon-green/30" :
                        "text-neon-pink border-neon-pink/30"
                      )}>
                        {reg.status}
                      </span>
                      <h3 className="font-bold text-lg">{reg.ign}</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-gray-500 uppercase font-black">
                      <div>
                        <p className="mb-1">Match ID</p>
                        <p className="text-white">{reg.matchId}</p>
                      </div>
                      <div>
                        <p className="mb-1">UID</p>
                        <p className="text-white">{reg.uid}</p>
                      </div>
                      <div>
                        <p className="mb-1">Method</p>
                        <p className={cn(reg.paymentMethod === 'bKash' ? "text-neon-pink" : "text-orange-500")}>
                          {reg.paymentMethod}
                        </p>
                      </div>
                      <div>
                        <p className="mb-1">Transaction ID</p>
                        <p className="text-neon-blue font-mono">{reg.transactionId}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {reg.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => updateRegistrationStatus(reg.id, 'Approved')}
                          className="p-2 bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green hover:text-black transition-all"
                          title="Approve"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => updateRegistrationStatus(reg.id, 'Rejected')}
                          className="p-2 bg-neon-pink/10 text-neon-pink border border-neon-pink/20 hover:bg-neon-pink hover:text-black transition-all"
                          title="Reject"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => deleteRegistration(reg.id)}
                      className="p-2 text-gray-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic text-center py-12">
                No payment requests found.
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-2xl font-black uppercase italic">User Management</h2>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1 max-w-2xl">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search by UID..."
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  className="w-full bg-dark-surface border border-dark-border py-2 pl-10 pr-4 text-white text-xs font-black uppercase tracking-widest focus:outline-none focus:border-neon-green transition-all"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              {users.length > 0 && (
                <button
                  onClick={clearAllUsers}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-neon-pink/50 text-neon-pink font-black text-[10px] uppercase tracking-wider hover:bg-neon-pink/10 transition-all whitespace-nowrap"
                >
                  <Trash2 className="w-4 h-4" /> Wipe Database
                </button>
              )}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users
              .filter(user => user.uid.toLowerCase().includes(userSearchQuery.toLowerCase()))
              .map((user) => (
              <div key={user.id} className="p-6 bg-dark-surface border border-dark-border">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-neon-green">{user.ign}</h3>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">UID: {user.uid}</p>
                  </div>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="text-gray-600 hover:text-neon-pink transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mb-6 p-4 bg-dark-bg border border-dark-border rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-neon-blue" />
                    <span className="text-[10px] text-gray-500 uppercase font-black">Balance</span>
                  </div>
                  <span className="text-2xl font-black text-white">৳{user.balance}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setBalanceModal({ isOpen: true, userId: user.id, type: 'add', amount: '' })}
                    className="flex items-center justify-center gap-2 py-2 bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green hover:text-black transition-all text-[10px] font-black uppercase"
                  >
                    <ArrowUpCircle className="w-4 h-4" /> Add Money
                  </button>
                  <button
                    onClick={() => setBalanceModal({ isOpen: true, userId: user.id, type: 'deduct', amount: '' })}
                    className="flex items-center justify-center gap-2 py-2 bg-neon-pink/10 text-neon-pink border border-neon-pink/20 hover:bg-neon-pink hover:text-black transition-all text-[10px] font-black uppercase"
                  >
                    <ArrowDownCircle className="w-4 h-4" /> Deduct
                  </button>
                </div>
                <button
                  onClick={() => setBalanceModal({ isOpen: true, userId: user.id, type: 'set', amount: user.balance.toString() })}
                  className="w-full mt-3 py-2 border border-dark-border text-gray-500 hover:text-white hover:border-white transition-all text-[10px] font-black uppercase tracking-widest"
                >
                  Set Balance Manually
                </button>
              </div>
            ))}
          </div>
          {users.length > 0 && users.filter(user => user.uid.toLowerCase().includes(userSearchQuery.toLowerCase())).length === 0 && (
            <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic text-center py-12">
              No users found matching UID: "{userSearchQuery}"
            </p>
          )}
          {users.length === 0 && (
            <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic text-center py-12">
              No users found. Users are added automatically when their first registration is approved.
            </p>
          )}
        </div>
      )}

      {activeTab === 'deposits' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Deposit Requests</h2>
            {deposits.length > 0 && (
              <button
                onClick={() => {
                  setConfirmModal({
                    isOpen: true,
                    title: 'Clear All Deposits',
                    message: 'Are you sure you want to delete ALL deposit requests?',
                    isWarning: true,
                    onConfirm: () => {
                      setDeposits([]);
                      localStorage.setItem('ff_deposits', JSON.stringify([]));
                      setConfirmModal(prev => ({ ...prev, isOpen: false }));
                    }
                  });
                }}
                className="flex items-center gap-2 px-4 py-2 border border-neon-pink/50 text-neon-pink font-black text-[10px] uppercase tracking-wider hover:bg-neon-pink/10 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            )}
          </div>
          <div className="grid gap-4">
            {deposits.length > 0 ? (
              deposits.map((dep) => (
                <div key={dep.id} className="p-6 bg-dark-surface border border-dark-border flex flex-wrap items-center justify-between gap-6">
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={cn(
                        "px-2 py-0.5 text-[8px] font-black uppercase tracking-widest border rounded-full",
                        dep.status === 'Pending' ? "text-yellow-500 border-yellow-500/30" :
                        dep.status === 'Approved' ? "text-neon-green border-neon-green/30" :
                        "text-neon-pink border-neon-pink/30"
                      )}>
                        {dep.status}
                      </span>
                      <h3 className="font-bold text-lg">{dep.ign}</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-gray-500 uppercase font-black">
                      <div>
                        <p className="mb-1">UID</p>
                        <p className="text-white">{dep.uid}</p>
                      </div>
                      <div>
                        <p className="mb-1">Amount</p>
                        <p className="text-neon-blue font-black">৳{dep.amount}</p>
                      </div>
                      <div>
                        <p className="mb-1">Method</p>
                        <p className={cn(dep.paymentMethod === 'bKash' ? "text-neon-pink" : "text-orange-500")}>
                          {dep.paymentMethod}
                        </p>
                      </div>
                      <div>
                        <p className="mb-1">Transaction ID</p>
                        <p className="text-neon-blue font-mono">{dep.transactionId}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {dep.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => handleDepositAction(dep.id, 'Approved')}
                          className="p-2 bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green hover:text-black transition-all"
                          title="Approve"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDepositAction(dep.id, 'Rejected')}
                          className="p-2 bg-neon-pink/10 text-neon-pink border border-neon-pink/20 hover:bg-neon-pink hover:text-black transition-all"
                          title="Reject"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => deleteDeposit(dep.id)}
                      className="p-2 text-gray-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic text-center py-12">
                No deposit requests found.
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'withdrawals' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Withdrawal Requests</h2>
            {withdrawals.length > 0 && (
              <button
                onClick={() => {
                  setConfirmModal({
                    isOpen: true,
                    title: 'Clear All Withdrawals',
                    message: 'Are you sure you want to delete ALL withdrawal requests?',
                    isWarning: true,
                    onConfirm: () => {
                      setWithdrawals([]);
                      localStorage.setItem('ff_withdraws', JSON.stringify([]));
                      setConfirmModal(prev => ({ ...prev, isOpen: false }));
                    }
                  });
                }}
                className="flex items-center gap-2 px-4 py-2 border border-neon-pink/50 text-neon-pink font-black text-[10px] uppercase tracking-wider hover:bg-neon-pink/10 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            )}
          </div>
          <div className="grid gap-4">
            {withdrawals.length > 0 ? (
              withdrawals.map((wth) => (
                <div key={wth.id} className="p-6 bg-dark-surface border border-dark-border flex flex-wrap items-center justify-between gap-6">
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={cn(
                        "px-2 py-0.5 text-[8px] font-black uppercase tracking-widest border rounded-full",
                        wth.status === 'Pending' ? "text-yellow-500 border-yellow-500/30" :
                        wth.status === 'Approved' ? "text-neon-green border-neon-green/30" :
                        "text-neon-pink border-neon-pink/30"
                      )}>
                        {wth.status}
                      </span>
                      <h3 className="font-bold text-lg">{wth.ign}</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-gray-500 uppercase font-black">
                      <div>
                        <p className="mb-1">UID / Game UID</p>
                        <p className="text-white">{wth.uid}</p>
                        <p className="text-neon-pink">{wth.gameUid}</p>
                      </div>
                      <div>
                        <p className="mb-1">Amount</p>
                        <p className="text-neon-pink font-black">৳{wth.amount}</p>
                        <p className="text-[8px] text-gray-500">+ ৳5 Fee</p>
                      </div>
                      <div>
                        <p className="mb-1">Method</p>
                        <p className={cn(wth.paymentMethod === 'bKash' ? "text-neon-pink" : "text-orange-500")}>
                          {wth.paymentMethod}
                        </p>
                      </div>
                      <div>
                        <p className="mb-1">Number</p>
                        <p className="text-neon-blue font-mono">{wth.number}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {wth.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => handleWithdrawAction(wth.id, 'Approved')}
                          className="p-2 bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green hover:text-black transition-all"
                          title="Approve"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleWithdrawAction(wth.id, 'Rejected')}
                          className="p-2 bg-neon-pink/10 text-neon-pink border border-neon-pink/20 hover:bg-neon-pink hover:text-black transition-all"
                          title="Reject"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => deleteWithdraw(wth.id)}
                      className="p-2 text-gray-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 uppercase text-xs font-black tracking-widest italic text-center py-12">
                No withdrawal requests found.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="w-full max-w-sm bg-dark-surface border border-dark-border p-8">
            <h2 className={cn(
              "text-2xl font-black uppercase italic mb-4",
              confirmModal.isWarning ? "text-neon-pink" : "text-neon-blue"
            )}>
              {confirmModal.title}
            </h2>
            <p className="text-gray-400 text-xs uppercase font-black tracking-widest leading-relaxed mb-8">
              {confirmModal.message}
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className={cn(
                  "flex-1 py-4 font-black uppercase tracking-wider transition-all",
                  confirmModal.isWarning 
                    ? "bg-neon-pink text-black hover:bg-neon-pink/90 neon-glow-pink" 
                    : "bg-neon-blue text-black hover:bg-neon-blue/90 neon-glow-blue"
                )}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Balance Adjustment Modal */}
      {balanceModal.isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-dark-surface border border-dark-border p-8">
            <h2 className="text-2xl font-black uppercase italic mb-6">
              {balanceModal.type === 'add' ? 'Add' : balanceModal.type === 'deduct' ? 'Deduct' : 'Set'} <span className="text-neon-green">Balance</span>
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Amount (৳)</label>
                <input
                  autoFocus
                  type="number"
                  placeholder="Enter amount"
                  value={balanceModal.amount}
                  onChange={(e) => setBalanceModal({ ...balanceModal, amount: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-4 px-4 text-white text-xl font-black focus:outline-none focus:border-neon-green"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setBalanceModal({ ...balanceModal, isOpen: false })}
                  className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const amt = parseFloat(balanceModal.amount);
                    if (!isNaN(amt)) {
                      if (balanceModal.type === 'add') updateBalance(balanceModal.userId, amt);
                      else if (balanceModal.type === 'deduct') updateBalance(balanceModal.userId, -amt);
                      else updateBalance(balanceModal.userId, amt, true);
                    }
                  }}
                  className="flex-1 py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'hero' && (
        <div className="space-y-8">
          <h2 className="text-2xl font-black uppercase italic">Hero Section Management</h2>
          <form onSubmit={updateHero} className="max-w-4xl space-y-8 bg-dark-surface border border-dark-border p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Title Prefix</label>
                  <input
                    type="text"
                    value={heroConfig.title}
                    onChange={(e) => setHeroConfig({ ...heroConfig, title: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Highlight Text</label>
                  <input
                    type="text"
                    value={heroConfig.highlightText}
                    onChange={(e) => setHeroConfig({ ...heroConfig, highlightText: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Subtitle</label>
                  <textarea
                    rows={3}
                    value={heroConfig.subtitle}
                    onChange={(e) => setHeroConfig({ ...heroConfig, subtitle: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Background Image URL</label>
                  <input
                    type="text"
                    value={heroConfig.backgroundImage || ''}
                    onChange={(e) => setHeroConfig({ ...heroConfig, backgroundImage: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Join Button</label>
                    <input
                      type="text"
                      value={heroConfig.joinButtonText}
                      onChange={(e) => setHeroConfig({ ...heroConfig, joinButtonText: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 uppercase font-black mb-2">Leaderboard Button</label>
                    <input
                      type="text"
                      value={heroConfig.leaderboardButtonText}
                      onChange={(e) => setHeroConfig({ ...heroConfig, leaderboardButtonText: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-sm font-black uppercase text-gray-400">Hero Stats</h3>
                {heroConfig.stats.map((stat, index) => (
                  <div key={index} className="p-4 bg-dark-bg border border-dark-border space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-gray-500">Stat #{index + 1}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const newStats = heroConfig.stats.filter((_, i) => i !== index);
                          setHeroConfig({ ...heroConfig, stats: newStats });
                        }}
                        className="text-gray-500 hover:text-neon-pink transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Label"
                        value={stat.label}
                        onChange={(e) => {
                          const newStats = [...heroConfig.stats];
                          newStats[index].label = e.target.value;
                          setHeroConfig({ ...heroConfig, stats: newStats });
                        }}
                        className="w-full bg-dark-surface border border-dark-border py-2 px-3 text-xs text-white focus:outline-none focus:border-neon-green"
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={stat.value}
                        onChange={(e) => {
                          const newStats = [...heroConfig.stats];
                          newStats[index].value = e.target.value;
                          setHeroConfig({ ...heroConfig, stats: newStats });
                        }}
                        className="w-full bg-dark-surface border border-dark-border py-2 px-3 text-xs text-white focus:outline-none focus:border-neon-green"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setHeroConfig({ ...heroConfig, stats: [...heroConfig.stats, { label: '', value: '' }] })}
                  className="w-full py-2 border border-dashed border-dark-border text-gray-500 hover:text-neon-green hover:border-neon-green transition-all text-xs font-black uppercase"
                >
                  + Add Stat
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green"
            >
              Save Hero Configuration
            </button>
          </form>
        </div>
      )}

      {activeTab === 'navigation' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Navigation Management</h2>
            <div className="flex gap-4">
              <button
                onClick={resetNavigation}
                className="px-4 py-2 border border-dark-border text-gray-500 font-black text-xs uppercase tracking-wider hover:text-white transition-all"
              >
                Reset to Defaults
              </button>
              <button
                onClick={() => {
                  setEditingNav({ id: '', label: '', path: '', icon: 'Globe', order: navMenuItems.length });
                  setShowAddNav(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-neon-green text-black font-black text-xs uppercase tracking-wider hover:bg-neon-green/90 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Menu Item
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {navMenuItems.sort((a, b) => a.order - b.order).map((item) => (
              <div key={item.id} className="p-6 bg-dark-surface border border-dark-border group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-dark-bg border border-dark-border">
                      <Globe className="w-4 h-4 text-neon-green" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase">{item.label}</h3>
                      <p className="text-[10px] text-gray-500 font-mono">{item.path}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingNav(item);
                        setShowAddNav(true);
                      }}
                      className="p-2 text-gray-500 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteNavItem(item.id)}
                      className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'footer' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Footer Settings</h2>
            <button
              onClick={() => saveFooterConfig(footerConfig)}
              className="px-6 py-2 bg-neon-pink text-white font-black text-xs uppercase tracking-wider hover:scale-105 transition-all neon-glow-pink"
            >
              Save Changes
            </button>
          </div>

          <div className="grid gap-8">
            <div className="p-6 bg-dark-surface border border-dark-border rounded space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-neon-pink">General</h3>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Copyright Text</label>
                <input
                  type="text"
                  value={footerConfig.copyright}
                  onChange={(e) => setFooterConfig({ ...footerConfig, copyright: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded text-white focus:border-neon-pink transition-all"
                />
              </div>
            </div>

            <div className="p-6 bg-dark-surface border border-dark-border rounded space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-widest text-neon-pink">Footer Links</h3>
                <button
                  onClick={() => setFooterConfig({
                    ...footerConfig,
                    links: [...footerConfig.links, { label: 'New Link', url: '#' }]
                  })}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neon-pink hover:text-white transition-colors"
                >
                  <Plus className="w-3 h-3" /> Add Link
                </button>
              </div>
              
              <div className="space-y-4">
                {footerConfig.links.map((link, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-dark-bg border border-dark-border rounded">
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Label"
                        value={link.label}
                        onChange={(e) => {
                          const newLinks = [...footerConfig.links];
                          newLinks[index].label = e.target.value;
                          setFooterConfig({ ...footerConfig, links: newLinks });
                        }}
                        className="px-4 py-2 bg-dark-surface border border-dark-border rounded text-white text-sm focus:border-neon-pink transition-all"
                      />
                      <input
                        type="text"
                        placeholder="URL"
                        value={link.url}
                        onChange={(e) => {
                          const newLinks = [...footerConfig.links];
                          newLinks[index].url = e.target.value;
                          setFooterConfig({ ...footerConfig, links: newLinks });
                        }}
                        className="px-4 py-2 bg-dark-surface border border-dark-border rounded text-white text-sm focus:border-neon-pink transition-all"
                      />
                    </div>
                    <button
                      onClick={() => {
                        const newLinks = footerConfig.links.filter((_, i) => i !== index);
                        setFooterConfig({ ...footerConfig, links: newLinks });
                      }}
                      className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Leaderboard Management</h2>
            <button
              onClick={() => {
                setEditingLeaderboard({ id: '', rank: leaderboard.length + 1, name: '', kills: 0, wins: 0, points: 0 });
                setShowAddLeaderboard(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-neon-green text-black font-black text-xs uppercase tracking-wider hover:bg-neon-green/90 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Entry
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaderboard.sort((a, b) => a.rank - b.rank).map((entry) => (
              <div key={entry.id} className="p-6 bg-dark-surface border border-dark-border group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-dark-bg border border-dark-border overflow-hidden">
                      {entry.imageUrl ? (
                        <img src={entry.imageUrl} alt={entry.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-700">
                          <Users className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase">{entry.name}</h3>
                      <p className="text-[10px] text-neon-green font-black uppercase tracking-widest">Rank #{entry.rank}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingLeaderboard(entry);
                        setShowAddLeaderboard(true);
                      }}
                      className="p-2 text-gray-500 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteLeaderboardEntry(entry.id)}
                      className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center border-t border-dark-border pt-4">
                  <div>
                    <p className="text-[8px] text-gray-500 uppercase font-black">Kills</p>
                    <p className="text-sm font-bold text-neon-blue">{entry.kills}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-gray-500 uppercase font-black">Wins</p>
                    <p className="text-sm font-bold text-neon-pink">{entry.wins}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-gray-500 uppercase font-black">Points</p>
                    <p className="text-sm font-bold text-neon-green">{entry.points}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Rules Management</h2>
            <button
              onClick={() => {
                setEditingRule({ id: '', title: '', description: '', icon: 'ShieldCheck', color: 'text-neon-green' });
                setShowAddRule(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-neon-green text-black font-black text-xs uppercase tracking-wider hover:bg-neon-green/90 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Rule
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rules.map((rule) => (
              <div key={rule.id} className="p-6 bg-dark-surface border border-dark-border group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 bg-dark-bg border border-dark-border", rule.color)}>
                      <ScrollText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase">{rule.title}</h3>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingRule(rule);
                        setShowAddRule(true);
                      }}
                      className="p-2 text-gray-500 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteRule(rule.id)}
                      className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'pages' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase italic">Page Management</h2>
            <button
              onClick={() => {
                setEditingPage({ id: '', name: '', path: '', content: '', icon: 'FileText' });
                setShowAddPage(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-neon-green text-black font-black text-xs uppercase tracking-wider hover:bg-neon-green/90 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Page
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <div key={page.id} className="p-6 bg-dark-surface border border-dark-border group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-dark-bg border border-dark-border">
                      <Globe className="w-4 h-4 text-neon-green" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase">{page.name}</h3>
                      <p className="text-[10px] text-gray-500 font-mono">{page.path}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingPage(page);
                        setShowAddPage(true);
                      }}
                      className="p-2 text-gray-500 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    {!page.isSystem && (
                      <button
                        onClick={() => deletePage(page.id)}
                        className="p-2 text-gray-500 hover:text-neon-pink transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-dark-bg border border-dark-border">Icon: {page.icon}</span>
                  {page.isSystem && <span className="px-2 py-0.5 bg-neon-blue/10 text-neon-blue border border-neon-blue/20">System Page</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Nav Item Modal */}
      {showAddNav && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-lg bg-dark-surface border border-dark-border p-8">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-8">
              {editingNav?.id ? 'Edit' : 'Add'} <span className="text-neon-green">Menu Item</span>
            </h2>
            <form onSubmit={addNavMenuItem} className="space-y-6">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Label</label>
                <input
                  type="text"
                  required
                  value={editingNav?.label}
                  onChange={(e) => setEditingNav({ ...editingNav!, label: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Path</label>
                <input
                  type="text"
                  required
                  value={editingNav?.path}
                  onChange={(e) => setEditingNav({ ...editingNav!, path: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Icon (Lucide Name)</label>
                <select
                  value={editingNav?.icon}
                  onChange={(e) => setEditingNav({ ...editingNav!, icon: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all"
                >
                  <option value="Home">Home</option>
                  <option value="Swords">Swords</option>
                  <option value="BarChart3">BarChart3</option>
                  <option value="ScrollText">ScrollText</option>
                  <option value="LayoutDashboard">LayoutDashboard</option>
                  <option value="Globe">Globe</option>
                  <option value="Info">Info</option>
                  <option value="HelpCircle">HelpCircle</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddNav(false);
                    setEditingNav(null);
                  }}
                  className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all"
                >
                  {editingNav?.id ? 'Update' : 'Add'} Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Page Modal */}
      {showAddPage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-dark-surface border border-dark-border p-8 max-h-[90vh] overflow-y-auto">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-8">
              {editingPage?.id ? 'Edit' : 'Add'} <span className="text-neon-green">Page</span>
            </h2>
            <form onSubmit={addPage} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Page Name</label>
                  <input
                    type="text"
                    required
                    disabled={editingPage?.isSystem}
                    value={editingPage?.name}
                    onChange={(e) => setEditingPage({ ...editingPage!, name: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Path (e.g. /about)</label>
                  <input
                    type="text"
                    required
                    disabled={editingPage?.isSystem}
                    value={editingPage?.path}
                    onChange={(e) => setEditingPage({ ...editingPage!, path: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Icon (Lucide Name)</label>
                <select
                  value={editingPage?.icon}
                  onChange={(e) => setEditingPage({ ...editingPage!, icon: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green transition-all"
                >
                  <option value="FileText">FileText</option>
                  <option value="Settings">Settings</option>
                  <option value="HelpCircle">HelpCircle</option>
                  <option value="Info">Info</option>
                  <option value="Trophy">Trophy</option>
                  <option value="Swords">Swords</option>
                  <option value="BarChart3">BarChart3</option>
                  <option value="ScrollText">ScrollText</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Page Content (Markdown)</label>
                <textarea
                  rows={10}
                  value={editingPage?.content}
                  onChange={(e) => setEditingPage({ ...editingPage!, content: e.target.value })}
                  className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white font-mono text-sm focus:outline-none focus:border-neon-green transition-all"
                  placeholder="# Welcome to my page..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddPage(false);
                    setEditingPage(null);
                  }}
                  className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green"
                >
                  {editingPage?.id ? 'Update Page' : 'Create Page'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showAddMatch && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-dark-surface border border-dark-border p-8">
            <h2 className="text-3xl font-black uppercase italic mb-8">{newMatch.id ? 'Edit' : 'Create'} <span className="text-neon-green">Match</span></h2>
            <form onSubmit={addMatch} className="space-y-6">
              <input
                required
                type="text"
                placeholder="Match Title"
                value={newMatch.title || ''}
                onChange={(e) => setNewMatch({ ...newMatch, title: e.target.value })}
                className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
              />
              <input
                type="text"
                placeholder="Image URL (Optional)"
                value={newMatch.imageUrl || ''}
                onChange={(e) => setNewMatch({ ...newMatch, imageUrl: e.target.value })}
                className="w-full bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Entry Fee"
                  value={newMatch.entryFee || ''}
                  onChange={(e) => setNewMatch({ ...newMatch, entryFee: e.target.value })}
                  className="bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                />
                <input
                  required
                  type="text"
                  placeholder="Prize Pool"
                  value={newMatch.prizePool || ''}
                  onChange={(e) => setNewMatch({ ...newMatch, prizePool: e.target.value })}
                  className="bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="date"
                  value={newMatch.date || ''}
                  onChange={(e) => setNewMatch({ ...newMatch, date: e.target.value })}
                  className="bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                />
                <input
                  required
                  type="time"
                  value={newMatch.time || ''}
                  onChange={(e) => setNewMatch({ ...newMatch, time: e.target.value })}
                  className="bg-dark-bg border border-dark-border py-3 px-4 text-white focus:outline-none focus:border-neon-green"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowAddMatch(false)}
                  className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green"
                >
                  Create Match
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
