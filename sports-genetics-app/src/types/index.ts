// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  dateOfBirth: string;
  sex: 'male' | 'female';
  sport: string;
  level: 'recreational' | 'amateur' | 'professional';
  profilePhoto?: string;
  createdAt: string;
}

// Anthropometric Data
export interface AnthropometricData {
  weight: number; // kg
  height: number; // cm
  bmi?: number;
  bodyFat?: number; // percentage
  muscleMass?: number; // kg
  updatedAt: string;
}

// Health Data
export interface Comorbidity {
  id: string;
  name: string;
  diagnosisDate: string;
  status: 'controlled' | 'uncontrolled';
}

export interface Medication {
  id: string;
  commercialName: string;
  activeIngredient: string;
  dosage: string;
  frequency: string;
  timeOfDay: string[];
  interactions?: string[];
}

// Genetic Data
export type GenotypeValue = 'AA' | 'AB' | 'BB' | 'CC' | 'TT' | 'GG' | 'CT' | 'AG' | 'II' | 'ID' | 'DD' | 'RR' | 'RX' | 'XX';

export interface SNP {
  rsid: string;
  gene: string;
  genotype: GenotypeValue;
  category: GeneticCategory;
  interpretation: string;
  score: number; // 0-100
}

export type GeneticCategory =
  | 'strength_power'
  | 'endurance'
  | 'body_composition'
  | 'recovery'
  | 'injury_risk'
  | 'antioxidant'
  | 'metabolism'
  | 'sleep'
  | 'training_sensitivity';

export interface GeneticProfile {
  userId: string;
  snps: SNP[];
  uploadDate: string;
  fileType: string;
  processedAt: string;
  overallScores: {
    [key in GeneticCategory]: number;
  };
}

// Training Data
export interface TrainingZone {
  zone: number;
  name: string;
  hrRange: [number, number];
  percentageMax: [number, number];
  purpose: string;
}

export interface WorkoutSession {
  id: string;
  date: string;
  type: 'strength' | 'power' | 'endurance' | 'recovery' | 'mixed';
  duration: number; // minutes
  load: number; // arbitrary units
  exercises: Exercise[];
  notes?: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  weight?: number;
  rest: number; // seconds
  intensity: number; // percentage
}

export interface TrainingPlan {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  weeks: WeekPlan[];
  goals: string[];
  geneticProfile: GeneticProfile;
}

export interface WeekPlan {
  weekNumber: number;
  phase: 'accumulation' | 'intensification' | 'recovery';
  sessions: WorkoutSession[];
  totalLoad: number;
}

// Recovery and Monitoring
export interface HRVData {
  date: string;
  hrv: number;
  restingHR: number;
  sleepQuality: number; // 0-100
  readiness: number; // 0-100
}

export interface WearableData {
  source: 'oura' | 'garmin' | 'apple_watch' | 'whoop';
  date: string;
  steps: number;
  calories: number;
  activeMinutes: number;
  sleepHours: number;
  hrv?: number;
  restingHR?: number;
}

// Alerts and Notifications
export interface Alert {
  id: string;
  type: 'overtraining' | 'adaptation_window' | 'recovery' | 'supplement' | 'sleep' | 'medication_interaction';
  severity: 'low' | 'moderate' | 'high';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable?: boolean;
  action?: string;
}

// Injury Risk Assessment
export interface InjuryRisk {
  overallRisk: number; // 0-100
  geneticScore: number;
  acuteChronicRatio: number;
  hrvScore: number;
  historicalRisk: number;
  recommendations: string[];
}

// Nutrition and Supplementation
export interface NutritionPlan {
  userId: string;
  dailyCalories: number;
  macros: {
    protein: number; // grams
    carbs: number;
    fat: number;
  };
  supplements: Supplement[];
  mealTiming: MealTiming[];
}

export interface Supplement {
  name: string;
  dosage: string;
  timing: string;
  reason: string;
  geneticBasis?: string;
}

export interface MealTiming {
  meal: string;
  time: string;
  calories: number;
  purpose: string;
}

// Reports
export interface Report {
  id: string;
  userId: string;
  type: 'genetic' | 'training' | 'nutrition' | 'comprehensive';
  generatedAt: string;
  data: any;
  pdfUrl?: string;
}

// Lab Results
export interface LabResult {
  id: string;
  userId: string;
  date: string;
  type: 'blood' | 'ergospirometry' | 'bioimpedance';
  results: any;
  fileUrl?: string;
}
