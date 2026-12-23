import { useState } from 'react';
import type { CreateTaskInput, Priority } from '../types/task';

interface TaskFormProps {
  onSubmit: (input: CreateTaskInput) => Promise<void>;
  initialValues?: Partial<CreateTaskInput>;
}

const PRIORITIES: { value: Priority; label: string; bg: string }[] = [
  { value: 'low', label: 'Low', bg: '#bef264' },
  { value: 'medium', label: 'Medium', bg: '#fde047' },
  { value: 'high', label: 'High', bg: '#f87171' },
];

function toDateInputValue(iso?: string): string {
  if (!iso) return '';
  return iso.slice(0, 10);
}

export function TaskForm({ onSubmit, initialValues }: TaskFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [dueDate, setDueDate] = useState(toDateInputValue(initialValues?.dueDate));
  const [priority, setPriority] = useState<Priority>(initialValues?.priority ?? 'medium');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        title,
        description: description || undefined,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        priority,
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
    } catch {
      setError('Gagal menyimpan task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="neo-card flex flex-col gap-3 rounded-2xl p-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Judul</span>
        <input
          className="field-base rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111111] placeholder:text-[#9a9a9a]"
          placeholder="Judul task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Deskripsi</span>
        <textarea
          className="field-base min-h-[64px] resize-none rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111111] placeholder:text-[#9a9a9a]"
          placeholder="Deskripsi (opsional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <label className="flex flex-1 flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Tenggat</span>
          <input
            type="date"
            className="field-base rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#111111]"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-[#111111]">Prioritas</span>
          <div className="neo-border flex gap-1.5 rounded-xl bg-white p-1">
            {PRIORITIES.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setPriority(p.value)}
                className="rounded-lg border-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-all duration-150"
                style={
                  priority === p.value
                    ? { backgroundColor: p.bg, borderColor: '#111111', color: '#111111' }
                    : { backgroundColor: 'transparent', borderColor: 'transparent', color: '#8a8a8a' }
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {error && (
        <p className="animate-fade-in neo-border rounded-lg bg-[#fecaca] px-3 py-2 text-sm font-semibold text-[#111111]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="neo-border neo-press flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-3 py-2.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-[5px_5px_0_0_#bef264] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        {submitting ? 'Menyimpan...' : 'Tambah Task'}
      </button>
    </form>
  );
}
