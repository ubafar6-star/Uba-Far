
export enum SportType {
  FOOTBALL = 'كرة القدم',
  BODYBUILDING = 'كمال الأجسام',
  RUNNING = 'الجري',
  CROSSFIT = 'كروس فيت',
  SWIMMING = 'السباحة',
  YOGA = 'اليوغا'
}

export interface UserProfile {
  name: string;
  sport: SportType;
  experienceLevel: 'مبتدئ' | 'متوسط' | 'محترف';
  weight: number; // kg
  height: number; // cm
}

export interface TrainingPlan {
  overview: string;
  dailyRoutine: string[];
  nutritionTips: string[];
}

export interface Player {
  id: number;
  name: string;
  sport: string;
  calories: number;
}
