export interface AppChoice {
  apps: number;
  categories: number;
  over: boolean;
  save: () => Promise<boolean>;
}

export interface AppChooserProps {
  max?: number;
  onChoice: (choice: AppChoice) => void;
  onFull?: () => void;
}

export const NO_CHOICE: AppChoice = { apps: 0, categories: 0, over: false, save: async () => true };
