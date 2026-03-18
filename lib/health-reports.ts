import { Patient, DoseRecord } from '@/lib/mock-data';

export interface HealthReport {
  patientId: string;
  period: 'weekly' | 'monthly';
  startDate: Date;
  endDate: Date;
  adherencePercentage: number;
  totalDoses: number;
  confirmedDoses: number;
  missedDoses: number;
  pendingDoses: number;
  improvementTrend: number; // percentage change from previous period
  dailyBreakdown: DailyBreakdown[];
  recommendations: string[];
  summary: string;
  generatedAt: Date;
}

export interface DailyBreakdown {
  date: Date;
  adherenceRate: number;
  dosesConfirmed: number;
  dosesTotal: number;
  notes?: string;
}

/**
 * Generate weekly health report for a patient
 */
export function generateWeeklyReport(
  patient: Patient,
  doseRecords: DoseRecord[]
): HealthReport {
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 7);

  return generateReport(patient, doseRecords, 'weekly', startDate, endDate);
}

/**
 * Generate monthly health report for a patient
 */
export function generateMonthlyReport(
  patient: Patient,
  doseRecords: DoseRecord[]
): HealthReport {
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setMonth(startDate.getMonth() - 1);

  return generateReport(patient, doseRecords, 'monthly', startDate, endDate);
}

/**
 * Core report generation logic
 */
function generateReport(
  patient: Patient,
  doseRecords: DoseRecord[],
  period: 'weekly' | 'monthly',
  startDate: Date,
  endDate: Date
): HealthReport {
  const patientDoses = doseRecords.filter(d => 
    d.patientId === patient.id &&
    d.date >= startDate &&
    d.date <= endDate
  );

  const confirmedDoses = patientDoses.filter(d => d.status === 'taken').length;
  const missedDoses = patientDoses.filter(d => d.status === 'missed').length;
  const pendingDoses = patientDoses.filter(d => d.status === 'pending').length;
  const totalDoses = patientDoses.length || 1;

  const adherencePercentage = Math.round((confirmedDoses / totalDoses) * 100);

  // Calculate improvement trend (simulated for demo)
  const previousPeriodAdherence = calculatePreviousPeriodAdherence(patient);
  const improvementTrend = adherencePercentage - previousPeriodAdherence;

  // Generate daily breakdown
  const dailyBreakdown = generateDailyBreakdown(patient, doseRecords, startDate, endDate);

  // Generate personalized recommendations
  const recommendations = generateRecommendations(patient, adherencePercentage, improvementTrend);

  // Generate summary
  const summary = generateSummary(patient, adherencePercentage, improvementTrend);

  return {
    patientId: patient.id,
    period,
    startDate,
    endDate,
    adherencePercentage,
    totalDoses,
    confirmedDoses,
    missedDoses,
    pendingDoses,
    improvementTrend,
    dailyBreakdown,
    recommendations,
    summary,
    generatedAt: new Date(),
  };
}

/**
 * Generate daily adherence breakdown
 */
function generateDailyBreakdown(
  patient: Patient,
  doseRecords: DoseRecord[],
  startDate: Date,
  endDate: Date
): DailyBreakdown[] {
  const breakdown: DailyBreakdown[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    const dateStr = current.toISOString().split('T')[0];
    const dayDoses = doseRecords.filter(d => 
      d.patientId === patient.id &&
      d.date.toISOString().split('T')[0] === dateStr
    );

    const confirmedCount = dayDoses.filter(d => d.status === 'taken').length;
    const totalCount = dayDoses.length || patient.dosesPerDay;
    const adherenceRate = totalCount > 0 ? (confirmedCount / totalCount) * 100 : 0;

    breakdown.push({
      date: new Date(current),
      adherenceRate: Math.round(adherenceRate),
      dosesConfirmed: confirmedCount,
      dosesTotal: totalCount,
    });

    current.setDate(current.getDate() + 1);
  }

  return breakdown;
}

/**
 * Simulate previous period adherence for trend calculation
 */
function calculatePreviousPeriodAdherence(patient: Patient): number {
  return Math.max(patient.adherenceRate - 5, 0);
}

/**
 * Generate personalized recommendations
 */
function generateRecommendations(
  patient: Patient,
  currentAdherence: number,
  trend: number
): string[] {
  const recommendations: string[] = [];

  if (currentAdherence >= 90) {
    recommendations.push('Excellent adherence! Keep up the great work. Consider rewarding yourself for your consistency.');
  } else if (currentAdherence >= 75) {
    recommendations.push('Good progress! Try setting phone reminders at the same time each day to maintain consistency.');
  } else if (currentAdherence >= 50) {
    recommendations.push('Moderate adherence. Connect with your ASHA worker for additional support and motivation.');
  } else {
    recommendations.push('Low adherence detected. Please reach out to your healthcare provider immediately.');
  }

  if (trend > 10) {
    recommendations.push('Great improvement! Your adherence is increasing. Keep this momentum going!');
  } else if (trend < -10) {
    recommendations.push('Your adherence has declined. Consider discussing barriers with your ASHA worker.');
  }

  if (patient.streak === 0) {
    recommendations.push('Your streak was recently broken. Focus on starting fresh and building a new consistent routine.');
  }

  recommendations.push(`Next goal: Achieve ${Math.min(currentAdherence + 10, 100)}% adherence next week.`);

  return recommendations;
}

/**
 * Generate human-readable summary
 */
function generateSummary(
  patient: Patient,
  adherence: number,
  trend: number
): string {
  let summary = `During this period, your medication adherence was ${adherence}%. `;
  
  if (trend > 0) {
    summary += `This is an improvement of ${Math.abs(trend)}% from the previous period. `;
  } else if (trend < 0) {
    summary += `This is a decline of ${Math.abs(trend)}% from the previous period. `;
  }

  if (adherence >= 90) {
    summary += 'Your consistent adherence is helping manage your health effectively.';
  } else if (adherence >= 70) {
    summary += 'Continue working on consistency to maximize treatment benefits.';
  } else {
    summary += 'Please prioritize medication adherence as recommended by your healthcare provider.';
  }

  return summary;
}

/**
 * Export report as PDF-ready format
 */
export function formatReportForExport(report: HealthReport): string {
  return `
HEALTH ADHERENCE REPORT
=======================
Period: ${report.startDate.toDateString()} to ${report.endDate.toDateString()}

SUMMARY
-------
Adherence Rate: ${report.adherencePercentage}%
Total Doses: ${report.totalDoses}
Confirmed: ${report.confirmedDoses}
Missed: ${report.missedDoses}
Improvement: ${report.improvementTrend > 0 ? '+' : ''}${report.improvementTrend}%

${report.summary}

RECOMMENDATIONS
---------------
${report.recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}

Generated: ${report.generatedAt.toLocaleString()}
  `;
}
