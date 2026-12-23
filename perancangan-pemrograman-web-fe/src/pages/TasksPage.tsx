import { useMemo, useState } from 'react';
import { AiTaskComposer } from '../components/AiTaskComposer';
import { AppBackground } from '../components/AppBackground';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import type { CreateTaskInput } from '../types/task';

const STAT_CARDS = [
  { key: 'total', label: 'Total', bg: '#7dd3fc' },
  { key: 'done', label: 'Selesai', bg: '#bef264' },
  { key: 'pending', label: 'Berjalan', bg: '#fde047' },
] as const;

export function TasksPage() {
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();
  const { user, logout } = useAuth();
  const [aiDraft, setAiDraft] = useState<CreateTaskInput | null>(null);

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.done).length;
    return { total: tasks.length, done, pending: tasks.length - done };
  }, [tasks]);

  return (
    <div className="app-shell">
      <AppBackground />

      <div className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 p-6">
        <header className="animate-fade-in-up flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="neo-border flex h-10 w-10 items-center justify-center rounded-xl bg-[#bef264] shadow-[3px_3px_0_0_#111111]">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-[#111111]">
                <path
                  d="M9 12.5 11 14.5 15.5 9.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 8.5c0-2.357 0-3.535.732-4.268C4.464 3.5 5.643 3.5 8 3.5h8c2.357 0 3.535 0 4.268.732C21 4.964 21 6.143 21 8.5v7c0 2.357 0 3.535-.732 4.268C19.535 20.5 18.357 20.5 16 20.5H8c-2.357 0-3.535 0-4.268-.732C3 19.035 3 17.857 3 15.5v-7Z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-lg font-extrabold text-[#111111]">Task Manager</h1>
              <p className="text-xs font-semibold text-[#8a8a8a]">Perancangan &amp; Pemrograman Web</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-semibold text-[#4b4b4b] sm:inline">{user?.email}</span>
            <button
              onClick={logout}
              className="neo-border neo-press-sm flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#111111] hover:bg-[#fecaca]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                <path
                  d="M15 17v.5A2.5 2.5 0 0 1 12.5 20h-6A2.5 2.5 0 0 1 4 17.5v-11A2.5 2.5 0 0 1 6.5 4h6A2.5 2.5 0 0 1 15 6.5V7M9 12h11m0 0-3-3m3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Logout
            </button>
          </div>
        </header>

        {tasks.length > 0 && (
          <div
            className="animate-fade-in-up grid grid-cols-3 gap-3"
            style={{ animationDelay: '60ms' }}
          >
            {STAT_CARDS.map((s) => (
              <div
                key={s.key}
                className="neo-border rounded-xl p-3.5 shadow-[3px_3px_0_0_#111111]"
                style={{ backgroundColor: s.bg }}
              >
                <p className="text-2xl font-extrabold text-[#111111]">{stats[s.key]}</p>
                <p className="text-xs font-bold uppercase tracking-wide text-[#111111]/70">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="animate-fade-in-up" style={{ animationDelay: '110ms' }}>
          <AiTaskComposer onParsed={setAiDraft} />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '160ms' }}>
          <TaskForm
            key={aiDraft ? JSON.stringify(aiDraft) : 'empty'}
            onSubmit={createTask}
            initialValues={aiDraft ?? undefined}
          />
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm font-semibold text-[#4b4b4b]">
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
            Memuat task...
          </div>
        )}
        {error && (
          <p className="animate-fade-in neo-border rounded-lg bg-[#fecaca] px-3 py-2 text-sm font-semibold text-[#111111]">
            {error}
          </p>
        )}
        {!loading && !error && (
          <TaskList
            tasks={tasks}
            onToggleDone={(id, done) => updateTask(id, { done })}
            onDelete={deleteTask}
          />
        )}
      </div>
    </div>
  );
}
