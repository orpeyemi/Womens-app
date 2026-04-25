import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { LogIn, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

interface SignInProps {
  onSuccess: () => void;
  onSignUpClick: () => void;
}

export default function SignIn({ onSuccess, onSignUpClick }: SignInProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white border border-sage-200 rounded-3xl p-8 md:p-12 shadow-sm space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-terracotta-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn className="text-terracotta-600" size={32} />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900">Welcome Back</h2>
          <p className="text-slate-500">Sign in to your success suite.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-terracotta-50 border border-terracotta-200 rounded-2xl text-terracotta-600 text-sm italic">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                required
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-terracotta-200"
                placeholder="mama@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                required
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-terracotta-200"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-terracotta-500 text-white py-4 rounded-2xl font-bold hover:bg-terracotta-600 transition-colors flex items-center justify-center shadow-lg shadow-terracotta-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin mr-2" /> : "Sign In"}
            <ArrowRight className="ml-2" size={18} />
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <button
              onClick={onSignUpClick}
              className="text-terracotta-600 font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-slate-400 italic">
          "Quiet moments lead to grand movements."
        </p>
      </div>
    </div>
  );
}
