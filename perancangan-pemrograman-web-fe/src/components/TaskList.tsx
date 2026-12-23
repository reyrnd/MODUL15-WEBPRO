import type { Task } from '../types/task';

interface TaskListProps {
  tasks: Task[];
  onToggleDone: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_BG: Record<Task['priority'], string> = {
  low: '#bef264',
  medium: '#fde047',
  high: '#f87171',
};

function formatDate(iso?: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

export function TaskList({ tasks, onToggleDone, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="neo-card animate-fade-in flex flex-col items-center gap-3 rounded-2xl p-10 text-center">
        <div className="neo-border flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fef9ec]">
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#111111]">
            <path
              d="M9 12.5 11 14.5 15.5 9.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <p className="text-sm font-bold text-[#111111]">Belum ada task.</p>
        <p className="text-xs font-medium text-[#8a8a8a]">Tambahkan task baru lewat form di atas.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task, i) => {
        const due = formatDate(task.dueDate);
        return (
          <li
            key={task.id}
            className="neo-card neo-press-sm animate-fade-in-up group flex items-start justify-between gap-3 rounded-xl p-4"
            style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
          >
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => onToggleDone(task.id, !task.done)}
                className="neo-border mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors duration-150"
                style={{ backgroundColor: task.done ? '#bef264' : '#ffffff' }}
                aria-label={task.done ? 'Tandai belum selesai' : 'Tandai selesai'}
              >
                {task.done && (
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#111111]">
                    <path
                      d="M5 12.5 9.5 17 19 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <div>
                <p
                  className={`text-sm font-bold ${
                    task.done ? 'text-[#a5a5a5] line-through' : 'text-[#111111]'
                  }`}
                >
                  {task.title}
                </p>
                {task.description && (
                  <p className="mt-0.5 text-xs font-medium text-[#6b6b6b]">{task.description}</p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span
                    className="neo-border inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#111111]"
                    style={{ backgroundColor: PRIORITY_BG[task.priority] }}
                  >
                    {task.priority}
                  </span>
                  {due && (
                    <span className="neo-border inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#4b4b4b]">
                      <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                        <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M3.5 9.5h17M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      {due}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => onDelete(task.id)}
              className="neo-border shrink-0 rounded-lg bg-white p-1.5 text-[#111111] opacity-0 transition-all duration-150 hover:bg-[#fecaca] group-hover:opacity-100"
              aria-label="Hapus task"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path
                  d="M4 7h16M9.5 7V5.5a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5V7m-8 0 .8 12.02A2 2 0 0 0 9.29 21h5.42a2 2 0 0 0 1.99-1.98L17.5 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
