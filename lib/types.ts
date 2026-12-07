export type Emotion = 'idle' | 'happy' | 'excited' | 'sad' | 'angry' | 'confused' | 'surprised' | 'sleepy' | 'thinking' | 'talking';
export type Action = 'none' | 'bounce' | 'wave' | 'jump' | 'dance' | 'point' | 'run' | 'float' | 'shake' | 'tilt';
export type ChatMessage = { role: 'user' | 'assistant'; content: string; emotion?: Emotion; action?: Action };
