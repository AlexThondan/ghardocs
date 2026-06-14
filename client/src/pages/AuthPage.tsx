import { Link } from 'react-router-dom';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login, register } from '@/lib/auth';

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [familyName, setFamilyName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit() {
    try {
      if (mode === 'register') {
        await register(familyName.trim(), name.trim(), email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
      navigate('/dashboard');
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? e?.message ?? 'Auth failed');
    }
  }

  return (
    <div className="mx-auto flex min-h-[72vh] max-w-4xl items-center justify-center px-4 py-10">

      <div className="grid w-full gap-0 overflow-hidden rounded-[2rem] border border-borderdark bg-slatecard lg:grid-cols-2">
        <div className="bg-hero p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Welcome back</p>
          <h1 className="mt-4 font-display text-4xl text-white">Access your family vault.</h1>
          <p className="mt-4 text-textSecondary">JWT auth, refresh tokens, PIN lock, and 2FA hooks are ready in the backend contract.</p>
        </div>
        <div className="p-8">
          <div className="mb-6 flex gap-3">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                mode === 'login' ? 'border-white/20 bg-white/10 text-white' : 'border-borderdark bg-navy text-textSecondary'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                mode === 'register' ? 'border-white/20 bg-white/10 text-white' : 'border-borderdark bg-navy text-textSecondary'
              }`}
            >
              Create family
            </button>
          </div>

          <div className="grid gap-4">
            {mode === 'register' && (
              <input
                className="rounded-2xl border border-borderdark bg-navy px-4 py-3 outline-none"
                placeholder="Family name"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
              />
            )}

            {mode === 'register' && (
              <input
                className="rounded-2xl border border-borderdark bg-navy px-4 py-3 outline-none"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            <input
              className="rounded-2xl border border-borderdark bg-navy px-4 py-3 outline-none"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="rounded-2xl border border-borderdark bg-navy px-4 py-3 outline-none"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={onSubmit}
              className="rounded-2xl bg-gradient-to-r from-saffron to-orangeDeep px-4 py-3 font-semibold text-white"
            >
              {mode === 'register' ? 'Create family' : 'Sign in'}
            </button>

            <p className="text-sm text-textSecondary">
              {mode === 'login' ? (
                <>
                  New family?{' '}
                  <button type="button" className="text-white underline" onClick={() => setMode('register')}>
                    Create one
                  </button>
                </>
              ) : (
                <>
                  Already have a family vault?{' '}
                  <button type="button" className="text-white underline" onClick={() => setMode('login')}>
                    Login
                  </button>
                </>
              )}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}