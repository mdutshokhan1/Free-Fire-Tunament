import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Wallet, LogOut, Trophy, CheckCircle2, Clock, XCircle, PlusCircle, MinusCircle, Smartphone, Hash, Coins, ShieldCheck, AlertCircle } from 'lucide-react';
import { User as UserType, Registration, TournamentMatch, DepositRequest, WithdrawRequest } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Profile = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [matches, setMatches] = useState<TournamentMatch[]>([]);
  const [userDeposits, setUserDeposits] = useState<DepositRequest[]>([]);
  const [userWithdraws, setUserWithdraws] = useState<WithdrawRequest[]>([]);
  const [activeTab, setActiveTab] = useState<'tournaments' | 'deposits' | 'withdrawals'>('tournaments');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [depositForm, setDepositForm] = useState({ amount: '', method: 'bKash' as 'bKash' | 'Nagad', trxId: '' });
  const [withdrawForm, setWithdrawForm] = useState({ amount: '', method: 'bKash' as 'bKash' | 'Nagad', number: '', gameUid: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = localStorage.getItem('ff_current_user');
    if (!currentUser) {
      navigate('/');
      return;
    }

    const userData = JSON.parse(currentUser);
    const allUsers: UserType[] = JSON.parse(localStorage.getItem('ff_users') || '[]');
    const updatedUser = allUsers.find(u => u.uid === userData.uid);

    if (updatedUser) {
      setUser(updatedUser);
      localStorage.setItem('ff_current_user', JSON.stringify(updatedUser));
    } else {
      setUser(userData);
    }

    const allRegistrations: Registration[] = JSON.parse(localStorage.getItem('ff_registrations') || '[]');
    const userRegistrations = allRegistrations.filter(r => r.uid === userData.uid);
    setRegistrations(userRegistrations);

    const allMatches: TournamentMatch[] = JSON.parse(localStorage.getItem('ff_matches') || '[]');
    setMatches(allMatches);

    const allDeposits: DepositRequest[] = JSON.parse(localStorage.getItem('ff_deposits') || '[]');
    setUserDeposits(allDeposits.filter(d => d.uid === userData.uid));

    const allWithdraws: WithdrawRequest[] = JSON.parse(localStorage.getItem('ff_withdraws') || '[]');
    setUserWithdraws(allWithdraws.filter(w => w.uid === userData.uid));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('ff_current_user');
    window.dispatchEvent(new Event('storage'));
    navigate('/');
  };

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!depositForm.amount || !depositForm.trxId) {
      setError('Please fill all fields');
      return;
    }

    const newRequest: DepositRequest = {
      id: `DEP-${Math.floor(1000 + Math.random() * 9000)}`,
      uid: user.uid,
      ign: user.ign,
      amount: parseFloat(depositForm.amount),
      paymentMethod: depositForm.method,
      transactionId: depositForm.trxId,
      timestamp: Date.now(),
      status: 'Pending'
    };

    const allDeposits = JSON.parse(localStorage.getItem('ff_deposits') || '[]');
    const updatedDeposits = [...allDeposits, newRequest];
    localStorage.setItem('ff_deposits', JSON.stringify(updatedDeposits));
    setUserDeposits(updatedDeposits.filter(d => d.uid === user.uid));
    
    setSuccess('Deposit request submitted successfully!');
    setDepositForm({ amount: '', method: 'bKash', trxId: '' });
    setTimeout(() => {
      setShowDepositModal(false);
      setSuccess('');
    }, 2000);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const amount = parseFloat(withdrawForm.amount);
    const totalDeduction = amount + 5; // 5 Taka fee

    if (!withdrawForm.amount || !withdrawForm.number || !withdrawForm.gameUid) {
      setError('Please fill all fields');
      return;
    }

    if (amount < 20) {
      setError('Minimum withdraw amount is ৳20');
      return;
    }

    if (user.balance < totalDeduction) {
      setError(`Insufficient balance. You need ৳${totalDeduction} (including ৳5 fee)`);
      return;
    }

    const newRequest: WithdrawRequest = {
      id: `WTH-${Math.floor(1000 + Math.random() * 9000)}`,
      uid: user.uid,
      ign: user.ign,
      gameUid: withdrawForm.gameUid,
      amount: amount,
      paymentMethod: withdrawForm.method,
      number: withdrawForm.number,
      timestamp: Date.now(),
      status: 'Pending'
    };

    // Optimistically deduct balance
    const allUsers: UserType[] = JSON.parse(localStorage.getItem('ff_users') || '[]');
    const updatedUsers = allUsers.map(u => {
      if (u.uid === user.uid) {
        const updated = { ...u, balance: u.balance - totalDeduction };
        localStorage.setItem('ff_current_user', JSON.stringify(updated));
        setUser(updated);
        return updated;
      }
      return u;
    });
    localStorage.setItem('ff_users', JSON.stringify(updatedUsers));
    window.dispatchEvent(new Event('storage'));

    const allWithdraws = JSON.parse(localStorage.getItem('ff_withdraws') || '[]');
    const updatedWithdraws = [...allWithdraws, newRequest];
    localStorage.setItem('ff_withdraws', JSON.stringify(updatedWithdraws));
    setUserWithdraws(updatedWithdraws.filter(w => w.uid === user.uid));
    
    setSuccess('Withdraw request submitted successfully!');
    setWithdrawForm({ amount: '', method: 'bKash', number: '', gameUid: '' });
    setTimeout(() => {
      setShowWithdrawModal(false);
      setSuccess('');
    }, 2000);
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Card */}
        <div className="lg:col-span-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-dark-surface border border-dark-border p-8 shadow-2xl"
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center">
                <User className="w-8 h-8 text-neon-green" />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase italic tracking-tighter">{user.ign}</h2>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">UID: {user.uid}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-dark-bg border border-dark-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-500">Current Balance</span>
                  <Wallet className="w-4 h-4 text-neon-green" />
                </div>
                <div className="text-4xl font-black italic text-neon-green">
                  ৳{user.balance}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowDepositModal(true)}
                  className="py-3 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue font-black uppercase tracking-widest text-[10px] flex items-center justify-center space-x-2 hover:bg-neon-blue hover:text-black transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Deposit</span>
                </button>
                <button
                  onClick={() => setShowWithdrawModal(true)}
                  className="py-3 bg-neon-pink/10 border border-neon-pink/30 text-neon-pink font-black uppercase tracking-widest text-[10px] flex items-center justify-center space-x-2 hover:bg-neon-pink hover:text-black transition-all"
                >
                  <MinusCircle className="w-4 h-4" />
                  <span>Withdraw</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Phone</span>
                  <span className="font-bold">{user.phone}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Status</span>
                  <span className="px-2 py-1 bg-neon-green/10 text-neon-green text-[10px] font-black uppercase tracking-widest">Verified</span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-4 border border-red-500/50 text-red-500 font-black uppercase tracking-wider hover:bg-red-500/10 transition-all flex items-center justify-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-dark-surface border border-dark-border p-8 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">
                Activity <span className="text-neon-green">History</span>
              </h2>
              <div className="flex bg-dark-bg border border-dark-border p-1">
                <button
                  onClick={() => setActiveTab('tournaments')}
                  className={cn(
                    "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === 'tournaments' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white"
                  )}
                >
                  Matches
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
                  Withdraws
                </button>
              </div>
            </div>

            {activeTab === 'tournaments' && (
              <>
                {registrations.length === 0 ? (
                  <div className="py-20 text-center border border-dashed border-dark-border">
                    <p className="text-gray-500 font-black uppercase tracking-widest text-sm">No registrations found</p>
                    <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-widest">Join a tournament to see it here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {registrations.map((reg) => {
                      const match = matches.find(m => m.id === reg.matchId);
                      return (
                        <div key={reg.id} className="bg-dark-bg border border-dark-border p-6 hover:border-neon-green/50 transition-all group">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <h3 className="text-xl font-black uppercase italic tracking-tighter group-hover:text-neon-green transition-colors">
                                {match?.title || 'Unknown Tournament'}
                              </h3>
                              <div className="flex items-center space-x-4 mt-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                  {new Date(reg.timestamp).toLocaleDateString()}
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                  ID: {reg.transactionId}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4">
                              {reg.status === 'Approved' && (
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-neon-green/10 text-neon-green border border-neon-green/20">
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Approved</span>
                                </div>
                              )}
                              {reg.status === 'Pending' && (
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                  <Clock className="w-4 h-4" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Pending</span>
                                </div>
                              )}
                              {reg.status === 'Rejected' && (
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-red-500/10 text-red-500 border border-red-500/20">
                                  <XCircle className="w-4 h-4" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Rejected</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {reg.status === 'Approved' && match?.roomId && (
                            <div className="mt-6 pt-6 border-t border-dark-border grid grid-cols-2 gap-4">
                              <div className="p-4 bg-dark-surface border border-dark-border">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Room ID</p>
                                <p className="text-lg font-black text-neon-green tracking-wider">{match.roomId}</p>
                              </div>
                              <div className="p-4 bg-dark-surface border border-dark-border">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Password</p>
                                <p className="text-lg font-black text-neon-green tracking-wider">{match.password}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {activeTab === 'deposits' && (
              <>
                {userDeposits.length === 0 ? (
                  <div className="py-20 text-center border border-dashed border-dark-border">
                    <p className="text-gray-500 font-black uppercase tracking-widest text-sm">No deposits found</p>
                    <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-widest">Add balance to see history here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userDeposits.map((dep) => (
                      <div key={dep.id} className="bg-dark-bg border border-dark-border p-6 hover:border-neon-blue/50 transition-all group">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className={cn(
                                "px-2 py-0.5 text-[8px] font-black uppercase tracking-widest",
                                dep.paymentMethod === 'bKash' ? "bg-neon-pink/20 text-neon-pink" : "bg-orange-500/20 text-orange-500"
                              )}>
                                {dep.paymentMethod}
                              </span>
                              <span className="text-xs font-black text-gray-400">#{dep.id}</span>
                            </div>
                            <h3 className="text-2xl font-black italic text-neon-blue">৳{dep.amount}</h3>
                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                {new Date(dep.timestamp).toLocaleDateString()}
                              </span>
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                TRX: {dep.transactionId}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            {dep.status === 'Approved' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-neon-green/10 text-neon-green border border-neon-green/20">
                                <CheckCircle2 className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Approved</span>
                              </div>
                            )}
                            {dep.status === 'Pending' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                <Clock className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Pending</span>
                              </div>
                            )}
                            {dep.status === 'Rejected' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-red-500/10 text-red-500 border border-red-500/20">
                                <XCircle className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Rejected</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {activeTab === 'withdrawals' && (
              <>
                {userWithdraws.length === 0 ? (
                  <div className="py-20 text-center border border-dashed border-dark-border">
                    <p className="text-gray-500 font-black uppercase tracking-widest text-sm">No withdrawals found</p>
                    <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-widest">Withdraw money to see history here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userWithdraws.map((wth) => (
                      <div key={wth.id} className="bg-dark-bg border border-dark-border p-6 hover:border-neon-pink/50 transition-all group">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className={cn(
                                "px-2 py-0.5 text-[8px] font-black uppercase tracking-widest",
                                wth.paymentMethod === 'bKash' ? "bg-neon-pink/20 text-neon-pink" : "bg-orange-500/20 text-orange-500"
                              )}>
                                {wth.paymentMethod}
                              </span>
                              <span className="text-xs font-black text-gray-400">#{wth.id}</span>
                            </div>
                            <h3 className="text-2xl font-black italic text-neon-pink">৳{wth.amount}</h3>
                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                {new Date(wth.timestamp).toLocaleDateString()}
                              </span>
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                To: {wth.number}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            {wth.status === 'Approved' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-neon-green/10 text-neon-green border border-neon-green/20">
                                <CheckCircle2 className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Approved</span>
                              </div>
                            )}
                            {wth.status === 'Pending' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                <Clock className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Pending</span>
                              </div>
                            )}
                            {wth.status === 'Rejected' && (
                              <div className="flex items-center space-x-2 px-3 py-1.5 bg-red-500/10 text-red-500 border border-red-500/20">
                                <XCircle className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Rejected</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Deposit Modal */}
      <AnimatePresence>
        {showDepositModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md bg-dark-surface border border-dark-border p-8"
            >
              <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-8">
                Add <span className="text-neon-blue">Balance</span>
              </h2>

              <div className="space-y-6 mb-8">
                <div className="p-4 bg-neon-blue/5 border border-neon-blue/20">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Payment Numbers (Send Money)</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-neon-pink">bKash:</span>
                      <span className="text-sm font-mono font-bold">01306044944</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-orange-500">Nagad:</span>
                      <span className="text-sm font-mono font-bold">01872863983</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleDeposit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}
                  {success && (
                    <div className="p-3 bg-neon-green/10 border border-neon-green/20 text-neon-green text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{success}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setDepositForm({ ...depositForm, method: 'bKash' })}
                      className={cn(
                        "py-3 text-[10px] font-black uppercase tracking-widest border transition-all",
                        depositForm.method === 'bKash' ? "bg-neon-pink border-neon-pink text-black" : "border-dark-border text-gray-500"
                      )}
                    >
                      bKash
                    </button>
                    <button
                      type="button"
                      onClick={() => setDepositForm({ ...depositForm, method: 'Nagad' })}
                      className={cn(
                        "py-3 text-[10px] font-black uppercase tracking-widest border transition-all",
                        depositForm.method === 'Nagad' ? "bg-orange-500 border-orange-500 text-black" : "border-dark-border text-gray-500"
                      )}
                    >
                      Nagad
                    </button>
                  </div>

                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="number"
                      placeholder="Amount"
                      value={depositForm.amount}
                      onChange={(e) => setDepositForm({ ...depositForm, amount: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-blue transition-all"
                    />
                  </div>

                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Transaction ID"
                      value={depositForm.trxId}
                      onChange={(e) => setDepositForm({ ...depositForm, trxId: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-blue transition-all"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowDepositModal(false)}
                      className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-neon-blue text-black font-black uppercase tracking-wider hover:bg-neon-blue/90 transition-all neon-glow-blue"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Withdraw Modal */}
      <AnimatePresence>
        {showWithdrawModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md bg-dark-surface border border-dark-border p-8"
            >
              <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-8">
                Withdraw <span className="text-neon-pink">Money</span>
              </h2>

              <div className="space-y-6 mb-8">
                <div className="p-4 bg-neon-pink/5 border border-neon-pink/20">
                  <div className="flex items-center space-x-2 text-neon-pink mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Withdrawal Rules</span>
                  </div>
                  <ul className="text-[10px] text-gray-400 space-y-1 uppercase font-bold tracking-widest">
                    <li>• Minimum Withdraw: ৳20</li>
                    <li>• Withdrawal Fee: ৳5 (Fixed)</li>
                    <li>• Processing Time: 1-12 Hours</li>
                  </ul>
                </div>

                <form onSubmit={handleWithdraw} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}
                  {success && (
                    <div className="p-3 bg-neon-green/10 border border-neon-green/20 text-neon-green text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{success}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setWithdrawForm({ ...withdrawForm, method: 'bKash' })}
                      className={cn(
                        "py-3 text-[10px] font-black uppercase tracking-widest border transition-all",
                        withdrawForm.method === 'bKash' ? "bg-neon-pink border-neon-pink text-black" : "border-dark-border text-gray-500"
                      )}
                    >
                      bKash
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithdrawForm({ ...withdrawForm, method: 'Nagad' })}
                      className={cn(
                        "py-3 text-[10px] font-black uppercase tracking-widest border transition-all",
                        withdrawForm.method === 'Nagad' ? "bg-orange-500 border-orange-500 text-black" : "border-dark-border text-gray-500"
                      )}
                    >
                      Nagad
                    </button>
                  </div>

                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="bKash/Nagad Number"
                      value={withdrawForm.number}
                      onChange={(e) => setWithdrawForm({ ...withdrawForm, number: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-pink transition-all"
                    />
                  </div>

                  <div className="relative">
                    <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="number"
                      placeholder="Amount (Min ৳20)"
                      value={withdrawForm.amount}
                      onChange={(e) => setWithdrawForm({ ...withdrawForm, amount: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-pink transition-all"
                    />
                  </div>

                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Game UID"
                      value={withdrawForm.gameUid}
                      onChange={(e) => setWithdrawForm({ ...withdrawForm, gameUid: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-pink transition-all"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowWithdrawModal(false)}
                      className="flex-1 py-4 border border-dark-border text-gray-500 font-black uppercase tracking-wider hover:text-white transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-neon-pink text-black font-black uppercase tracking-wider hover:bg-neon-pink/90 transition-all neon-glow-pink"
                    >
                      Withdraw
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
