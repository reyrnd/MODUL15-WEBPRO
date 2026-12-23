import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../lib/api';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await register({ email, password });
      navigate('/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal mendaftar');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Buat Akun" subtitle="Mulai kelola task kamu dengan lebih rapi">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Email</span>
          <input
            className="field-base rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#111111] placeholder:text-[#9a9a9a]"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Password</span>
          <input
            className="field-base rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#111111] placeholder:text-[#9a9a9a]"
            type="password"
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </label>

        {error && (
          <p className="animate-fade-in neo-border rounded-lg bg-[#fecaca] px-3 py-2 text-sm font-semibold text-[#111111]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="neo-border neo-press mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#bef264] px-4 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#111111] shadow-[5px_5px_0_0_#111111] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && (
            <svg className="h-4 w-4 animate-spin-slow" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="40"
                strokeDashoffset="10"
                opacity="0.9"
              />
            </svg>
          )}
          {submitting ? 'Mendaftar...' : 'Daftar'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm font-medium text-[#4b4b4b]">
        Sudah punya akun?{' '}
        <Link to="/login" className="font-bold text-[#111111] underline decoration-[#bef264] decoration-4 underline-offset-2">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
