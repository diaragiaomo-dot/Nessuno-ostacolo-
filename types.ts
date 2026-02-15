
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  category: 'social' | 'workshop' | 'sport' | 'advocacy';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'normal' | 'large';
}
