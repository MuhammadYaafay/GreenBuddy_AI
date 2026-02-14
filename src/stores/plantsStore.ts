import { create } from 'zustand';
import type { Plant } from '@/src/features/plants/data/plants.mock';
import { plantsData } from '@/src/features/plants/data/plants.mock';

interface PlantsStore {
  plants: Plant[];
  addPlant: (plant: Omit<Plant, 'id'>) => void;
  updatePlant: (id: string, plant: Partial<Plant>) => void;
  deletePlant: (id: string) => void;
  getPlantById: (id: string) => Plant | undefined;
}

export const usePlantsStore = create<PlantsStore>((set, get) => ({
  plants: plantsData,

  addPlant: (plant) => {
    set((state) => ({
      plants: [
        ...state.plants,
        {
          ...plant,
          id: Date.now().toString(),
        } as Plant,
      ],
    }));
  },

  updatePlant: (id, updates) => {
    set((state) => ({
      plants: state.plants.map((plant) =>
        plant.id === id ? { ...plant, ...updates } : plant
      ),
    }));
  },

  deletePlant: (id) => {
    set((state) => ({
      plants: state.plants.filter((plant) => plant.id !== id),
    }));
  },

  getPlantById: (id) => {
    return get().plants.find((plant) => plant.id === id);
  },
}));
