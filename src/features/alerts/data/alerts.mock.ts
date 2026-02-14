export interface Alert {
  id: string;
  type: 'water' | 'fertilize' | 'pest' | 'health';
  title: string;
  description: string;
  plantName: string;
  plantId: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  timestamp: string;
  isRead: boolean;
}

export const alertsData: Alert[] = [
  {
    id: '1',
    type: 'water',
    title: 'Water Needed',
    description: 'Peace Lily needs water today to prevent wilting',
    plantName: 'Peace Lily',
    plantId: '3',
    priority: 'urgent',
    timestamp: '2024-02-12T08:00:00',
    isRead: false,
  },
  {
    id: '2',
    type: 'pest',
    title: 'Pest Alert',
    description: 'Possible spider mites detected on leaves',
    plantName: 'Boston Fern',
    plantId: '6',
    priority: 'high',
    timestamp: '2024-02-11T14:30:00',
    isRead: false,
  },
  {
    id: '3',
    type: 'fertilize',
    title: 'Fertilizer Due',
    description: 'Basil is ready for monthly fertilizing',
    plantName: 'Basil',
    plantId: '5',
    priority: 'medium',
    timestamp: '2024-02-11T10:15:00',
    isRead: true,
  },
  {
    id: '4',
    type: 'health',
    title: 'Health Concern',
    description: 'Yellowing leaves detected - possible nutrient deficiency',
    plantName: 'Tomato Plant',
    plantId: '4',
    priority: 'high',
    timestamp: '2024-02-10T16:45:00',
    isRead: true,
  },
  {
    id: '5',
    type: 'water',
    title: 'Water Schedule',
    description: 'Orchid\'s watering day is today',
    plantName: 'Orchid',
    plantId: '7',
    priority: 'medium',
    timestamp: '2024-02-12T09:00:00',
    isRead: false,
  },
  {
    id: '6',
    type: 'water',
    title: 'Hydration Check',
    description: 'Monstera is due for watering',
    plantName: 'Monstera Deliciosa',
    plantId: '1',
    priority: 'medium',
    timestamp: '2024-02-11T11:20:00',
    isRead: true,
  },
];
