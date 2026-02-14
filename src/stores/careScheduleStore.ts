import { create } from 'zustand';
import type { CareTask } from '@/src/features/care/data/careSchedule.mock';
import { careScheduleData } from '@/src/features/care/data/careSchedule.mock';

interface CareScheduleStore {
  tasks: CareTask[];
  toggleTaskCompletion: (id: string) => void;
  addTask: (task: Omit<CareTask, 'id'>) => void;
  getTasksByDate: (date: string) => CareTask[];
  getCompletedCount: () => number;
}

export const useCareScheduleStore = create<CareScheduleStore>((set, get) => ({
  tasks: careScheduleData,

  toggleTaskCompletion: (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      ),
    }));
  },

  addTask: (task) => {
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          ...task,
          id: Date.now().toString(),
        } as CareTask,
      ],
    }));
  },

  getTasksByDate: (date) => {
    return get().tasks.filter((task) => task.date === date);
  },

  getCompletedCount: () => {
    return get().tasks.filter((task) => task.isCompleted).length;
  },
}));
