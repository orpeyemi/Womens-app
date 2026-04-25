import { useState, FormEvent } from 'react';
import { UserPlus, Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface SignUpProps {
  onSuccess: () => void;
  onSignInClick: () => void;
}

export default function SignUp({ onSuccess, onSignInClick }: SignUpProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });
      
      // Create user profile in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        displayName: name,
        email: email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white border border-sage-200 rounded-3xl p-8 md:p-12 shadow-sm space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <UserPlus className="text-sage-600" size={32} />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900">Join the Suite</h2>
          <p className="text-slate-500">Start your ethical growth journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-terracotta-50 border border-terracotta-200 rounded-2xl text-terracotta-600 text-sm italic">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                required
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-sage-200"
                placeholder="Mama Bear"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                required
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-sage-200"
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
                className="w-full bg-cream-50 border border-sage-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-sage-200"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sage-500 text-white py-4 rounded-2xl font-bold hover:bg-sage-600 transition-colors flex items-center justify-center shadow-lg shadow-sage-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin mr-2" /> : "Create Account"}
            <ArrowRight className="ml-2" size={18} />
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-sm text-slate-500">
            Already a member?{' '}
            <button
              onClick={onSignInClick}
              className="text-sage-600 font-bold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
