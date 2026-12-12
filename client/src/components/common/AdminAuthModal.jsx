import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Modal } from './Modal.jsx';
import { Input } from './Input.jsx';
import { Button } from './Button.jsx';
import { Lock, Eye, EyeOff, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export const AdminAuthModal = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!password) {
      triggerError('Please enter the admin password.');
      return;
    }

    try {
      setLoading(true);
      await login(password);
      toast.success('Admin authentication successful! Access granted.');
      onClose();
      navigate('/admin/dashboard');
    } catch (err) {
      triggerError(err.message || 'Wrong administrator information. Access denied.');
    } finally {
      setLoading(false);
    }
  };

  const triggerError = (msg) => {
    setErrorMessage(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Administrative Access Verification" maxWidth="max-w-md">
      <div
        className={`space-y-5 ${shake ? 'animate-shake' : ''}`}
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" }}
      >
        {/* Stylish Vault Header Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-obsidian-850/90 via-obsidian-900 to-obsidian-950 border border-emperor-500/25 flex items-center gap-3.5 shadow-inner">
          <div className="w-10 h-10 rounded-xl bg-emperor-500/15 border border-emperor-500/30 flex items-center justify-center text-emperor-400 shrink-0 shadow-[0_0_20px_rgba(245,184,0,0.15)]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-xs text-obsidian-300 leading-relaxed">
            This portal requires administrator authorization. Enter your master password to unlock the CMS dashboard.
          </p>
        </div>

        {/* Shake & Error feedback banner */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-600/60 text-xs text-rose-200 flex items-start gap-2.5 shadow-sm">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="font-bold block text-rose-300">Authentication Failed</span>
              <span>{errorMessage}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              label="Admin Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••••••"
              icon={Lock}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrorMessage('');
              }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-8 text-obsidian-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full"
              icon={ArrowRight}
            >
              Verify & Enter CMS
            </Button>
          </div>
        </form>

        {/* Security Footer & Cancel */}
        <div className="pt-3 border-t border-obsidian-800/80 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-obsidian-500">
            <ShieldCheck className="w-3.5 h-3.5 text-jade-400" />
            <span>JWT &bull; bcrypt Protected</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="text-obsidian-400 hover:text-white transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};

