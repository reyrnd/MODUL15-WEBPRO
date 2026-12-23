import { useState } from 'react';
import { api, ApiError } from '../lib/api';
import type { CreateTaskInput } from '../types/task';

interface AiTaskComposerProps {
  onParsed: (draft: CreateTaskInput) => void;
}

export function AiTaskComposer({ onParsed }: AiTaskComposerProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 3) return;

    setLoading(true);
    setError(null);
    try {
      const draft = await api.post<CreateTaskInput>('/ai/parse-task', { text });
      onParsed(draft);
      setText('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memproses dengan AI');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="neo-card relative overflow-visible rounded-2xl bg-[#fef9ec] p-5"
    >
      <span className="neo-border absolute -right-3 -top-4 rotate-6 rounded-lg bg-[#fde047] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#111111]">
        ✨ AI
      </span>

      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-sm font-extrabold text-[#111111]">
          <span className="neo-border flex h-7 w-7 items-center justify-center rounded-lg bg-[#bef264]">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#111111]">
              <path
                d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </span>
          Buat Task dari Bahasa Natural
        </label>
        <textarea
          className="field-base min-h-[76px] resize-none rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111111] placeholder:text-[#9a9a9a]"
          placeholder="Contoh: besok saya harus belajar Prisma, deadline Jumat, prioritas tinggi"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {error && (
          <p className="animate-fade-in neo-border rounded-lg bg-[#fecaca] px-3 py-2 text-sm font-semibold text-[#111111]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="neo-border neo-press flex items-center justify-center gap-2 self-start rounded-xl bg-[#111111] px-4 py-2 text-sm font-extrabold uppercase tracking-wide text-white shadow-[5px_5px_0_0_#bef264] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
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
              Memproses...
            </>
          ) : (
            <>✨ Buat dengan AI</>
          )}
        </button>
      </div>
    </form>
  );
}
