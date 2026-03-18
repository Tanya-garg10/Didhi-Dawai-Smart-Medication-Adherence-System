import { Patient, DoseRecord, Alert } from '@/lib/mock-data';

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  email?: string;
  phone?: string;
  notificationPreference: 'email' | 'sms' | 'both' | 'none';
}

export interface FamilyNotification {
  id: string;
  patientId: string;
  familyMemberId: string;
  type: 'missed_dose' | 'weekly_report' | 'encouragement' | 'achievement';
  subject: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export interface EncouragementMessage {
  id: string;
  fromFamilyId: string;
  toPatientId: string;
  message: string;
  createdAt: Date;
  read: boolean;
}

/**
 * Send notification to family members when dose is missed
 */
export function notifyFamilyMissedDose(
  patient: Patient,
  familyMembers: FamilyMember[],
  missedTime: string
): FamilyNotification[] {
  const notifications: FamilyNotification[] = [];
  const timestamp = new Date();

  familyMembers
    .filter(fm => fm.notificationPreference !== 'none')
    .forEach(family => {
      notifications.push({
        id: `notif_${Date.now()}_${family.id}`,
        patientId: patient.id,
        familyMemberId: family.id,
        type: 'missed_dose',
        subject: `${patient.name} missed a dose`,
        message: `${patient.name} missed their ${missedTime} dose. 
        
This is a reminder to check in on their health. You can:
- Call to remind them about the medication
- Send a supportive message through the app
- Alert their ASHA worker if this becomes a pattern`,
        timestamp,
        read: false,
        actionUrl: `/patients/${patient.id}?tab=family`,
      });
    });

  return notifications;
}

/**
 * Send weekly adherence report to family members
 */
export function notifyFamilyWeeklyReport(
  patient: Patient,
  familyMembers: FamilyMember[],
  weeklyAdherence: number,
  trend: number
): FamilyNotification[] {
  const notifications: FamilyNotification[] = [];
  const timestamp = new Date();

  const trendText = trend > 0 
    ? `improving by ${trend}%` 
    : trend < 0 
    ? `declining by ${Math.abs(trend)}%`
    : 'steady';

  familyMembers
    .filter(fm => fm.notificationPreference !== 'none')
    .forEach(family => {
      notifications.push({
        id: `notif_${Date.now()}_${family.id}`,
        patientId: patient.id,
        familyMemberId: family.id,
        type: 'weekly_report',
        subject: `Weekly adherence report for ${patient.name}`,
        message: `Weekly Adherence Report: ${weeklyAdherence}%

${patient.name}'s medication adherence is ${trendText} this week.

${weeklyAdherence >= 90 
  ? `Excellent! Keep supporting them to maintain this great progress.`
  : weeklyAdherence >= 70
  ? `Good progress. A little more support could help reach higher adherence.`
  : `Lower than expected. Please reach out to see if there are any challenges.`}

View full report: Check the app for detailed breakdown.`,
        timestamp,
        read: false,
        actionUrl: `/patients/${patient.id}?tab=reports`,
      });
    });

  return notifications;
}

/**
 * Notify family of patient achievement/milestone
 */
export function notifyFamilyAchievement(
  patient: Patient,
  familyMembers: FamilyMember[],
  achievement: string,
  streakDays?: number
): FamilyNotification[] {
  const notifications: FamilyNotification[] = [];
  const timestamp = new Date();

  familyMembers
    .filter(fm => fm.notificationPreference !== 'none')
    .forEach(family => {
      notifications.push({
        id: `notif_${Date.now()}_${family.id}`,
        patientId: patient.id,
        familyMemberId: family.id,
        type: 'achievement',
        subject: `${patient.name} achieved a milestone!`,
        message: `Great news! ${patient.name} has achieved: ${achievement}${
          streakDays ? ` - ${streakDays} consecutive days of adherence!` : ''
        }

This is a wonderful milestone in their health journey. Share your support and encouragement!`,
        timestamp,
        read: false,
        actionUrl: `/patients/${patient.id}?tab=achievements`,
      });
    });

  return notifications;
}

/**
 * Family member sends encouragement to patient
 */
export function sendEncouragementMessage(
  familyMemberId: string,
  patientId: string,
  message: string,
  familyMemberName: string
): EncouragementMessage {
  return {
    id: `msg_${Date.now()}`,
    fromFamilyId: familyMemberId,
    toPatientId: patientId,
    message: `Message from ${familyMemberName}: "${message}"

Thank you for staying committed to your health!`,
    createdAt: new Date(),
    read: false,
  };
}

/**
 * Get notification preferences for family
 */
export function getFamilyNotificationPreferences(patient: Patient): FamilyMember[] {
  if (!patient.familyContact) return [];

  // Mock family members for demo
  return [
    {
      id: `fam_${patient.id}_1`,
      name: patient.familyContact,
      relationship: 'Spouse',
      email: `${patient.familyContact.toLowerCase().replace(/\s/g, '')}@email.com`,
      phone: '+91 98765 00000',
      notificationPreference: 'both',
    },
    {
      id: `fam_${patient.id}_2`,
      name: 'Anil ' + patient.familyContact.split(' ')[1],
      relationship: 'Son',
      email: `anil.${patient.familyContact.toLowerCase().replace(/\s/g, '')}@email.com`,
      phone: '+91 94321 00000',
      notificationPreference: 'sms',
    },
  ];
}

/**
 * Generate family dashboard summary
 */
export function generateFamilyDashboardSummary(
  patient: Patient,
  doseRecords: DoseRecord[]
) {
  const patientDoses = doseRecords.filter(d => d.patientId === patient.id);
  const weekDoses = patientDoses.filter(d => {
    const daysAgo = Math.floor((Date.now() - d.date.getTime()) / (24 * 60 * 60 * 1000));
    return daysAgo <= 7;
  });

  const weekAdherence = weekDoses.length > 0
    ? Math.round((weekDoses.filter(d => d.status === 'taken').length / weekDoses.length) * 100)
    : 0;

  return {
    patientName: patient.name,
    condition: patient.condition,
    medicineTime: patient.medicineTime,
    dosesPerDay: patient.dosesPerDay,
    currentStreak: patient.streak,
    adherenceRate: patient.adherenceRate,
    weeklyAdherence,
    lastDoseStatus: patient.lastDoseStatus,
    needsAttention: patient.adherenceRate < 70 || patient.streak === 0,
  };
}
