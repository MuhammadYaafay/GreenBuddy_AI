export interface ScanResult {
  id: string;
  plantId: string;
  plant_id?: string;
  plantName: string;
  timestamp: string;
  image: string;
  diagnosis: string;
  disease?: string;
  confidence: number;
  severity: 'healthy' | 'mild' | 'moderate' | 'severe';
  severity_label?: string;
  health_score?: number;
  affectedAreas: string;
  treatmentSteps: string[];
  treatmentDuration: string;
  full_report_json?: Record<string, unknown>;
  confidence_breakdown?: {
    leaf_color?: { score: number; observation: string };
    texture_pattern?: { score: number; observation: string };
    shape_deformation?: { score: number; observation: string };
    overall_health?: { score: number; observation: string };
  };
  scan_summary?: string;
  heatmap_url?: string | null;
  treatment_applied?: string | null;
  created_at?: string;
  next_scan_days?: number;
  chat_narrative?: string;
  recommended_actions?: {
    immediate?: string;
    short_term?: string;
    long_term?: string;
  };
  verified_sources?: string[];
}

export const scansData: ScanResult[] = [
  {
    id: '1',
    plantId: '3',
    plantName: 'Peace Lily',
    timestamp: '2026-02-12T14:20:00',
    image: 'https://images.pexels.com/photos/3682157/pexels-photo-3682157.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Underwatering',
    confidence: 92,
    severity: 'moderate',
    affectedAreas: 'Leaf tips and margins showing browning and curling',
    treatmentSteps: [
      'Water thoroughly until water drains from the bottom',
      'Maintain consistent soil moisture',
      'Increase humidity by misting leaves',
      'Trim brown tips if needed',
    ],
    treatmentDuration: '7-10 days',
  },
  {
    id: '2',
    plantId: '6',
    plantName: 'Boston Fern',
    timestamp: '2026-02-10T10:45:00',
    image: 'https://images.pexels.com/photos/3518895/pexels-photo-3518895.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Spider Mite Infestation',
    confidence: 85,
    severity: 'mild',
    affectedAreas: 'Undersides of fronds, visible webbing',
    treatmentSteps: [
      'Isolate plant from others',
      'Spray with neem oil or insecticidal soap',
      'Increase humidity around the plant',
      'Repeat treatment every 3 days for 2 weeks',
    ],
    treatmentDuration: '14-21 days',
  },
  {
    id: '3',
    plantId: '1',
    plantName: 'Monstera Deliciosa',
    timestamp: '2026-02-11T16:30:00',
    image: 'https://images.pexels.com/photos/3621519/pexels-photo-3621519.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Healthy Plant',
    confidence: 97,
    severity: 'healthy',
    affectedAreas: 'No visible issues detected',
    treatmentSteps: [
      'Continue current care routine',
      'Monitor for new leaf development',
      'Maintain bright indirect light',
      'Water when top inch of soil is dry',
    ],
    treatmentDuration: 'Ongoing maintenance',
  },
  {
    id: '4',
    plantId: '4',
    plantName: 'Tomato Plant',
    timestamp: '2026-02-09T09:15:00',
    image: 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Nitrogen Deficiency',
    confidence: 88,
    severity: 'mild',
    affectedAreas: 'Lower and older leaves yellowing',
    treatmentSteps: [
      'Apply balanced fertilizer (10-10-10)',
      'Water plants thoroughly before fertilizing',
      'Repeat every 2 weeks',
      'Add compost to soil if possible',
    ],
    treatmentDuration: '10-14 days',
  },
  {
    id: '5',
    plantId: '5',
    plantName: 'Basil',
    timestamp: '2026-02-13T12:00:00',
    image: 'https://images.pexels.com/photos/3683008/pexels-photo-3683008.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Fungal Leaf Spot',
    confidence: 81,
    severity: 'moderate',
    affectedAreas: 'Brown spots on lower leaves',
    treatmentSteps: [
      'Remove affected leaves',
      'Avoid overhead watering',
      'Increase air circulation',
      'Apply organic fungicide if needed',
    ],
    treatmentDuration: '7-14 days',
  },
  {
    id: '6',
    plantId: '7',
    plantName: 'Orchid',
    timestamp: '2026-02-08T15:30:00',
    image: 'https://images.pexels.com/photos/1233519/pexels-photo-1233519.jpeg?auto=compress&cs=tinysrgb&w=400',
    diagnosis: 'Root Rot',
    confidence: 78,
    severity: 'severe',
    affectedAreas: 'Roots mushy, lower leaves yellowing',
    treatmentSteps: [
      'Remove plant from pot and trim affected roots',
      'Repot in fresh, well-draining orchid mix',
      'Reduce watering frequency',
      'Ensure pot has good drainage',
    ],
    treatmentDuration: '14-21 days',
  },
];
