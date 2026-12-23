import { useCallback, useEffect, useState } from 'react';
import { api, ApiError } from '../lib/api';
import type { CreateTaskInput, Task, UpdateTaskInput } from '../types/task';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get<Task[]>('/tasks');
      setTasks(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memuat data task');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createTask = useCallback(async (input: CreateTaskInput) => {
    const created = await api.post<Task>('/tasks', input);
    setTasks((prev) => [created, ...prev]);
  }, []);

  const updateTask = useCallback(async (id: string, input: UpdateTaskInput) => {
    const updated = await api.patch<Task>(`/tasks/${id}`, input);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, loading, error, reload: load, createTask, updateTask, deleteTask };
}
