export interface CareTask {
  id: string;
  plantId: string;
  plantName: string;
  type: 'water' | 'fertilize' | 'prune' | 'repot' | 'mist';
  description: string;
  date: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
}

export const careScheduleData: CareTask[] = [
  {
    id: '1',
    plantId: '1',
    plantName: 'Monstera Deliciosa',
    type: 'water',
    description: 'Water when top inch of soil feels dry',
    date: '2024-02-12',
    isCompleted: false,
    priority: 'high',
  },
  {
    id: '2',
    plantId: '3',
    plantName: 'Peace Lily',
    type: 'water',
    description: 'Keep soil consistently moist',
    date: '2024-02-12',
    isCompleted: true,
    priority: 'high',
  },
  {
    id: '3',
    plantId: '5',
    plantName: 'Basil',
    type: 'water',
    description: 'Check soil moisture daily',
    date: '2024-02-12',
    isCompleted: false,
    priority: 'high',
  },
  {
    id: '4',
    plantId: '5',
    plantName: 'Basil',
    type: 'fertilize',
    description: 'Apply balanced liquid fertilizer',
    date: '2024-02-14',
    isCompleted: false,
    priority: 'medium',
  },
  {
    id: '5',
    plantId: '4',
    plantName: 'Tomato Plant',
    type: 'water',
    description: 'Water deeply at base of plant',
    date: '2024-02-12',
    isCompleted: false,
    priority: 'high',
  },
  {
    id: '6',
    plantId: '4',
    plantName: 'Tomato Plant',
    type: 'fertilize',
    description: 'Apply tomato-specific fertilizer',
    date: '2024-02-15',
    isCompleted: false,
    priority: 'high',
  },
  {
    id: '7',
    plantId: '2',
    plantName: 'Snake Plant',
    type: 'water',
    description: 'Water when soil is completely dry',
    date: '2024-02-18',
    isCompleted: false,
    priority: 'low',
  },
  {
    id: '8',
    plantId: '6',
    plantName: 'Boston Fern',
    type: 'mist',
    description: 'Mist fronds to increase humidity',
    date: '2024-02-13',
    isCompleted: false,
    priority: 'medium',
  },
  {
    id: '9',
    plantId: '7',
    plantName: 'Orchid',
    type: 'water',
    description: 'Water orchid pot weekly',
    date: '2024-02-16',
    isCompleted: false,
    priority: 'medium',
  },
  {
    id: '10',
    plantId: '8',
    plantName: 'String of Pearls',
    type: 'water',
    description: 'Water when soil dries out between watering',
    date: '2024-02-20',
    isCompleted: false,
    priority: 'low',
  },
];
