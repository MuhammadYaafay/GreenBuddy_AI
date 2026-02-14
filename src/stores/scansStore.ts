import { create } from 'zustand';
import type { ScanResult } from '@/src/features/scan/data/scans.mock';
import { scansData } from '@/src/features/scan/data/scans.mock';

interface ScansStore {
  scans: ScanResult[];
  addScan: (scan: Omit<ScanResult, 'id'>) => void;
  getScansByPlantId: (plantId: string) => ScanResult[];
  getLatestScan: () => ScanResult | undefined;
}

export const useScansStore = create<ScansStore>((set, get) => ({
  scans: scansData,

  addScan: (scan) => {
    set((state) => ({
      scans: [
        {
          ...scan,
          id: Date.now().toString(),
        } as ScanResult,
        ...state.scans,
      ],
    }));
  },

  getScansByPlantId: (plantId) => {
    return get().scans.filter((scan) => scan.plantId === plantId);
  },

  getLatestScan: () => {
    const scans = get().scans;
    return scans.length > 0 ? scans[0] : undefined;
  },
}));
