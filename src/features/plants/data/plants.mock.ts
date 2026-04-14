export interface Plant {
  id: string;
  _id?: string;
  user_id?: string;
  name: string;
  type: 'Succulent' | 'Fern' | 'Flowering' | 'Vegetable' | 'Herb' | 'Tree';
  location: 'Indoor' | 'Outdoor';
  age_months?: number | null;
  healthScore: number;
  health_score?: number;
  image: string;
  lastWatered: string;
  nextWaterDate: string;
  sunlight: string;
  wateringFrequency: string;
  fertilizeFrequency: string;
  notes: string;
  addedDate: string;
  created_at?: string;
  updated_at?: string;
}

export const plantsData: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    type: 'Flowering',
    location: 'Indoor',
    healthScore: 85,
    image: 'https://images.pexels.com/photos/20419407/pexels-photo-20419407.jpeg',
    lastWatered: '2024-02-10',
    nextWaterDate: '2024-02-14',
    sunlight: 'Bright indirect light',
    wateringFrequency: 'Every 5-7 days',
    fertilizeFrequency: 'Monthly',
    notes: 'Growing well, new leaf emerging',
    addedDate: '2024-01-15',
  },
  {
    id: '3',
    name: 'Peace Lily',
    type: 'Flowering',
    location: 'Indoor',
    healthScore: 68,
    image: 'https://images.pexels.com/photos/15263474/pexels-photo-15263474.jpeg',
    lastWatered: '2024-02-11',
    nextWaterDate: '2024-02-13',
    sunlight: 'Low to medium light',
    wateringFrequency: 'Every 3-4 days',
    fertilizeFrequency: 'Bi-weekly',
    notes: 'Shows signs of underwatering, leaves drooping',
    addedDate: '2024-01-01',
  },
  {
    id: '4',
    name: 'Tomato Plant',
    type: 'Vegetable',
    location: 'Outdoor',
    healthScore: 75,
    image: 'https://images.pexels.com/photos/5010835/pexels-photo-5010835.jpeg',
    lastWatered: '2024-02-11',
    nextWaterDate: '2024-02-12',
    sunlight: '6-8 hours full sun',
    wateringFrequency: 'Daily in summer',
    fertilizeFrequency: 'Weekly',
    notes: 'Flowering stage, preparing fruit',
    addedDate: '2024-01-30',
  },
  {
    id: '5',
    name: 'Basil',
    type: 'Herb',
    location: 'Indoor',
    healthScore: 88,
    image: 'https://images.pexels.com/photos/7175543/pexels-photo-7175543.jpeg',
    lastWatered: '2024-02-11',
    nextWaterDate: '2024-02-13',
    sunlight: 'Bright light, 6+ hours',
    wateringFrequency: 'Every 2-3 days',
    fertilizeFrequency: 'Bi-weekly',
    notes: 'Thriving, ready for harvest',
    addedDate: '2024-02-01',
  },
  {
    id: '6',
    name: 'Boston Fern',
    type: 'Fern',
    location: 'Indoor',
    healthScore: 62,
    image: 'https://images.pexels.com/photos/35987859/pexels-photo-35987859.jpeg',
    lastWatered: '2024-02-10',
    nextWaterDate: '2024-02-12',
    sunlight: 'Indirect bright light',
    wateringFrequency: 'Every 2-3 days',
    fertilizeFrequency: 'Monthly',
    notes: 'Some browning at tips, may need humidity',
    addedDate: '2023-12-10',
  },
  {
    id: '7',
    name: 'Orchid',
    type: 'Flowering',
    location: 'Indoor',
    healthScore: 78,
    image: 'https://images.pexels.com/photos/29685456/pexels-photo-29685456.jpeg',
    lastWatered: '2024-02-09',
    nextWaterDate: '2024-02-16',
    sunlight: 'Bright indirect light',
    wateringFrequency: 'Weekly, water roots',
    fertilizeFrequency: 'Bi-weekly when growing',
    notes: 'Beautiful blooms expected soon',
    addedDate: '2024-01-10',
  },
  {
    id: '8',
    name: 'String of Pearls',
    type: 'Succulent',
    location: 'Indoor',
    healthScore: 81,
    image: 'https://img.freepik.com/free-photo/creeper-growing-wooden-wall_23-2147926465.jpg?t=st=1771076341~exp=1771079941~hmac=c757b6712fac5b91fe6aa764c22a382495e443073a2d6df120cdda4488d5404f',
    lastWatered: '2024-02-06',
    nextWaterDate: '2024-02-20',
    sunlight: 'Bright direct light',
    wateringFrequency: 'Every 2-3 weeks',
    fertilizeFrequency: 'Monthly in spring/summer',
    notes: 'Cascading beautifully, healthy growth',
    addedDate: '2024-01-05',
  },
  {
    id: '2',
    name: 'Snake Plant',
    type: 'Succulent',
    location: 'Indoor',
    healthScore: 92,
    image: 'https://images.pexels.com/photos/3511755/pexels-photo-3511755.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastWatered: '2024-02-08',
    nextWaterDate: '2024-02-25',
    sunlight: 'Low to bright light',
    wateringFrequency: 'Every 2-3 weeks',
    fertilizeFrequency: 'Quarterly',
    notes: 'Very hardy, minimal care needed',
    addedDate: '2023-11-20',
  },
];
