export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  role?: 'user' | 'assistant' | 'scan_event';
  message: string;
  timestamp: string;
  plant_id?: string;
  scan_id?: string | null;
  user_id?: string | null;
  created_at?: string;
}

export const chatMessagesData: ChatMessage[] = [
  {
    id: '1',
    sender: 'user',
    message: 'Why are my plant leaves turning yellow?',
    timestamp: '2024-02-12T10:30:00',
  },
  {
    id: '2',
    sender: 'assistant',
    message:
      'Yellow leaves can indicate several issues: overwatering, underwatering, nutrient deficiency, or pest infestation. I can help you diagnose! Try taking a photo of the affected leaves for more accurate analysis.',
    timestamp: '2024-02-12T10:31:00',
  },
  {
    id: '3',
    sender: 'user',
    message: 'My Monstera looks healthy but has small yellowing leaves',
    timestamp: '2024-02-12T10:32:00',
  },
  {
    id: '4',
    sender: 'assistant',
    message:
      'For Monsteras, small yellowing leaves often suggest: 1) Lower leaves naturally shedding (normal), 2) Inconsistent watering, or 3) Low nitrogen. I recommend checking soil moisture and considering a gentle fertilizer application.',
    timestamp: '2024-02-12T10:33:00',
  },
  {
    id: '5',
    sender: 'user',
    message: 'How often should I water my Monstera?',
    timestamp: '2024-02-12T10:34:00',
  },
  {
    id: '6',
    sender: 'assistant',
    message:
      'Monsteras prefer soil that dries out slightly between waterings. Generally, water when the top 1-2 inches of soil feel dry to the touch - usually every 5-7 days in warm seasons. Always ensure good drainage in the pot.',
    timestamp: '2024-02-12T10:35:00',
  },
];

export const suggestedQuestions = [
  'How do I increase humidity for my fern?',
  'What should I do about brown leaf tips?',
  'How often should I fertilize my plants?',
  'What are the signs of overwatering?',
  'Can I propagate my plant?',
];
