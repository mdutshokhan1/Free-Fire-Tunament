import React, { useState } from 'react';
import { X, User, Phone, Hash, LogIn, UserPlus, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserType) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    ign: '',
    uid: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const users: UserType[] = JSON.parse(localStorage.getItem('ff_users') || '[]');

    if (isLogin) {
      const user = users.find(u => u.uid === formData.uid && u.phone === formData.phone);
      if (user) {
        setSuccess(true);
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
          setSuccess(false);
        }, 1500);
      } else {
        setError('Invalid UID or Phone Number. Please check your credentials.');
      }
    } else {
      const exists = users.find(u => u.uid === formData.uid || u.phone === formData.phone);
      if (exists) {
        setError('UID or Phone Number already registered. Please login.');
      } else {
        const newUser: UserType = {
          id: Math.random().toString(36).substr(2, 9),
          ign: formData.ign,
          uid: formData.uid,
          phone: formData.phone,
          balance: 0,
          timestamp: Date.now(),
        };
        const updatedUsers = [...users, newUser];
        localStorage.setItem('ff_users', JSON.stringify(updatedUsers));
        setSuccess(true);
        setTimeout(() => {
          onAuthSuccess(newUser);
          onClose();
          setSuccess(false);
        }, 1500);
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-dark-surface border border-dark-border p-8 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-pink" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {!success ? (
            <>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
                  {isLogin ? 'Welcome' : 'Join'} <span className="text-neon-green">Back</span>
                </h2>
                <p className="text-xs text-gray-500 uppercase font-black tracking-widest">
                  {isLogin ? 'Login to your account' : 'Create your gaming profile'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                    <input
                      required
                      type="text"
                      placeholder="In-game Name (IGN)"
                      value={formData.ign}
                      onChange={(e) => setFormData({ ...formData, ign: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-4 pl-12 pr-4 text-white focus:outline-none focus:border-neon-green transition-all"
                    />
                  </div>
                )}

                <div className="relative group">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                  <input
                    required
                    type="text"
                    placeholder="Free Fire UID"
                    value={formData.uid}
                    onChange={(e) => setFormData({ ...formData, uid: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-4 pl-12 pr-4 text-white focus:outline-none focus:border-neon-green transition-all"
                  />
                </div>

                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border py-4 pl-12 pr-4 text-white focus:outline-none focus:border-neon-green transition-all"
                  />
                </div>

                {error && (
                  <p className="text-xs text-neon-pink font-bold uppercase tracking-widest text-center">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green flex items-center justify-center gap-2"
                >
                  {isLogin ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  {isLogin ? 'Login Now' : 'Register Now'}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setError('');
                    }}
                    className="text-xs text-gray-500 uppercase font-black tracking-widest hover:text-neon-blue transition-colors"
                  >
                    {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="w-20 h-20 text-neon-green mb-6 animate-bounce" />
              <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
                {isLogin ? 'Login Successful!' : 'Registration Successful!'}
              </h2>
              <p className="text-gray-400 uppercase text-xs font-black tracking-widest">
                Redirecting you to the arena...
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
