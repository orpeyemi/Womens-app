export interface BusinessIdea {
  title: string;
  niche: string;
  timeCommitment: string;
  potentialROI: string;
  description: string;
}

export interface ContentIdea {
  hook: string;
  idea: string;
  description: string;
}

export interface CaptionOutput {
  hooks: string[];
  captions: {
    short: string;
    medium: string;
    long: string;
  };
  hashtags: string[];
  visualSuggestions: string[];
}

export interface PromptItem {
  id: string;
  title: string;
  prompt: string;
  category: string;
}

export type AppView = 'dashboard' | 'ideas' | 'content' | 'planner' | 'vault' | 'hub' | 'signin' | 'signup';
