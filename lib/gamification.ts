import { Patient, DoseRecord } from '@/lib/mock-data';

export type BadgeType = 
  | 'streak_7' 
  | 'streak_14' 
  | 'streak_30' 
  | 'streak_60' 
  | 'streak_90'
  | 'speed_demon'
  | 'perfect_week'
  | 'consistency_champion'
  | 'comeback_kid';

export interface Badge {
  id: BadgeType;
  name: string;
  description: string;
  icon: string;
  requirement: string;
  unlockedAt?: Date;
}

export interface GameificationProfile {
  patientId: string;
  totalPoints: number;
  currentStreak: number;
  maxStreak: number;
  badges: Badge[];
  totalDosesConfirmed: number;
  rank?: number;
}

export const allBadges: Record<BadgeType, Badge> = {
  streak_7: {
    id: 'streak_7',
    name: '7-Day Warrior',
    description: 'Completed 7 consecutive doses',
    icon: '🔥',
    requirement: '7-day streak',
  },
  streak_14: {
    id: 'streak_14',
    name: '14-Day Champion',
    description: 'Completed 14 consecutive doses',
    icon: '⭐',
    requirement: '14-day streak',
  },
  streak_30: {
    id: 'streak_30',
    name: '30-Day Legend',
    description: 'Completed 30 consecutive doses',
    icon: '👑',
    requirement: '30-day streak',
  },
  streak_60: {
    id: 'streak_60',
    name: '60-Day Master',
    description: 'Completed 60 consecutive doses',
    icon: '💎',
    requirement: '60-day streak',
  },
  streak_90: {
    id: 'streak_90',
    name: '90-Day Incredible',
    description: 'Completed 90 consecutive doses',
    icon: '🏆',
    requirement: '90-day streak',
  },
  speed_demon: {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Confirmed dose within 15 minutes of reminder',
    icon: '⚡',
    requirement: 'Quick confirmation',
  },
  perfect_week: {
    id: 'perfect_week',
    name: 'Perfect Week',
    description: '100% adherence for 7 consecutive days',
    icon: '✨',
    requirement: 'Perfect adherence for 7 days',
  },
  consistency_champion: {
    id: 'consistency_champion',
    name: 'Consistency Champion',
    description: 'Never missed same time of day for 30 days',
    icon: '🎯',
    requirement: 'Consistent daily adherence',
  },
  comeback_kid: {
    id: 'comeback_kid',
    name: 'Comeback Kid',
    description: 'Improved adherence by 30% in a month',
    icon: '🚀',
    requirement: 'Significant improvement',
  },
};

/**
 * Calculate gamification profile for a patient
 */
export function calculateGamificationProfile(
  patient: Patient,
  doseRecords: DoseRecord[]
): GameificationProfile {
  const patientDoses = doseRecords.filter(d => d.patientId === patient.id);
  
  // Calculate points (10 points per confirmed dose + bonus points for streaks)
  const confirmationPoints = patientDoses.filter(d => d.status === 'taken').length * 10;
  const streakBonus = patient.streak * 5;
  const totalPoints = confirmationPoints + streakBonus;

  // Identify unlocked badges
  const unlockedBadges = checkBadgeUnlock(patient, patientDoses);

  return {
    patientId: patient.id,
    totalPoints,
    currentStreak: patient.streak,
    maxStreak: patient.streak, // In real app, track max separately
    badges: unlockedBadges,
    totalDosesConfirmed: patientDoses.filter(d => d.status === 'taken').length,
  };
}

/**
 * Check which badges patient has unlocked
 */
function checkBadgeUnlock(patient: Patient, doseRecords: DoseRecord[]): Badge[] {
  const unlocked: Badge[] = [];

  // Streak-based badges
  if (patient.streak >= 7) {
    unlocked.push({
      ...allBadges.streak_7,
      unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    });
  }
  if (patient.streak >= 14) {
    unlocked.push({
      ...allBadges.streak_14,
      unlockedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    });
  }
  if (patient.streak >= 30) {
    unlocked.push({
      ...allBadges.streak_30,
      unlockedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    });
  }
  if (patient.streak >= 60) {
    unlocked.push({
      ...allBadges.streak_60,
      unlockedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    });
  }
  if (patient.streak >= 90) {
    unlocked.push({
      ...allBadges.streak_90,
      unlockedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    });
  }

  // Perfect week badge (example: if current adherence >= 95% and streak >= 7)
  if (patient.adherenceRate >= 95 && patient.streak >= 7) {
    unlocked.push({
      ...allBadges.perfect_week,
      unlockedAt: new Date(),
    });
  }

  // Speed demon - simulate if we have recent quick confirmations
  if (doseRecords.filter(d => d.patientId === patient.id && d.status === 'taken').length >= 5) {
    unlocked.push({
      ...allBadges.speed_demon,
      unlockedAt: new Date(),
    });
  }

  return unlocked;
}

/**
 * Calculate leaderboard rankings
 */
export function calculateLeaderboard(
  patients: Patient[],
  doseRecords: DoseRecord[]
): GameificationProfile[] {
  const profiles = patients.map(patient => 
    calculateGamificationProfile(patient, doseRecords)
  );

  // Sort by total points descending
  return profiles
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .map((profile, index) => ({
      ...profile,
      rank: index + 1,
    }));
}

/**
 * Award challenge points for seasonal challenges
 */
export function getSeasonalChallenge() {
  return {
    id: 'march_marathon',
    name: 'March Medication Marathon',
    description: 'Maintain 100% adherence throughout March',
    reward: 500,
    progress: 75,
    endDate: '2024-03-31',
  };
}
