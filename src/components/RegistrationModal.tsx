import React, { useState } from 'react';
import { X, User, Hash, Phone, CreditCard, CheckCircle2 } from 'lucide-react';
import { TournamentMatch, Registration } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface RegistrationModalProps {
  match: TournamentMatch | null;
  onClose: () => void;
  onSubmit: (registration: Omit<Registration, 'id' | 'timestamp'>) => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ match, onClose, onSubmit }) => {
  const currentUser = JSON.parse(localStorage.getItem('ff_current_user') || 'null');

  const [formData, setFormData] = useState({
    ign: currentUser?.ign || '',
    uid: currentUser?.uid || '',
    phone: currentUser?.phone || '',
    paymentMethod: 'bKash' as 'bKash' | 'Nagad',
    transactionId: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!match) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      matchId: match.id,
      status: 'Pending',
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-dark-surface border border-dark-border p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          {/* Neon Borders */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-pink" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {!submitted ? (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
                  Register for <span className="text-neon-green">{match.title}</span>
                </h2>
                <p className="text-sm text-gray-500 uppercase font-black tracking-widest">
                  Entry Fee: <span className="text-neon-green">{match.entryFee}</span>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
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
                      placeholder="WhatsApp Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-4 pl-12 pr-4 text-white focus:outline-none focus:border-neon-green transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Select Payment Method</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'bKash' })}
                        className={cn(
                          "py-3 border font-black uppercase text-xs transition-all",
                          formData.paymentMethod === 'bKash' ? "border-neon-pink bg-neon-pink/10 text-neon-pink" : "border-dark-border text-gray-500"
                        )}
                      >
                        bKash
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: 'Nagad' })}
                        className={cn(
                          "py-3 border font-black uppercase text-xs transition-all",
                          formData.paymentMethod === 'Nagad' ? "border-orange-500 bg-orange-500/10 text-orange-500" : "border-dark-border text-gray-500"
                        )}
                      >
                        Nagad
                      </button>
                    </div>
                  </div>

                  <div className="relative group">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                    <input
                      required
                      type="text"
                      placeholder="Transaction ID (Payment Proof)"
                      value={formData.transactionId}
                      onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border py-4 pl-12 pr-4 text-white focus:outline-none focus:border-neon-green transition-all"
                    />
                  </div>
                </div>

                <div className="p-4 bg-neon-blue/5 border border-neon-blue/20 rounded-lg">
                  <p className="text-[10px] text-neon-blue uppercase font-black tracking-widest mb-1">
                    Payment Instructions (Send Money)
                  </p>
                  <div className="space-y-2 text-xs text-gray-400 leading-relaxed">
                    <p>
                      <span className="text-neon-pink font-bold">bKash:</span> 01306044944
                    </p>
                    <p>
                      <span className="text-orange-500 font-bold">Nagad:</span> 01872863983
                    </p>
                    <p className="mt-2">
                      Send <span className="text-white font-bold">{match.entryFee}</span> to the number above. 
                      Copy the Transaction ID and paste it above.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-neon-green text-black font-black uppercase tracking-wider hover:bg-neon-green/90 transition-all neon-glow-green"
                >
                  Complete Registration
                </button>
              </form>
            </>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="w-20 h-20 text-neon-green mb-6 animate-bounce" />
              <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
                Registration Successful!
              </h2>
              <p className="text-gray-400 uppercase text-xs font-black tracking-widest">
                Our team will verify your payment soon.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default RegistrationModal;
