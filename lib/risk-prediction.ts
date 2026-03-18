import { Patient, DoseRecord } from '@/lib/mock-data';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface RiskPattern {
  type: 'time_of_day' | 'day_of_week' | 'declining_trend' | 'irregular_pattern';
  confidence: number; // 0-1
  description: string;
  suggestedIntervention: string;
}

export interface RiskAssessment {
  patientId: string;
  riskLevel: RiskLevel;
  score: number; // 0-100
  patterns: RiskPattern[];
  recommendation: string;
  lastUpdated: Date;
}

/**
 * Analyze patient dose history to detect patterns and predict risk
 */
export function analyzePatientRisk(
  patient: Patient,
  doseRecords: DoseRecord[]
): RiskAssessment {
  const patientDoses = doseRecords.filter(d => d.patientId === patient.id);
  
  if (patientDoses.length === 0) {
    return {
      patientId: patient.id,
      riskLevel: 'medium',
      score: 50,
      patterns: [],
      recommendation: 'Insufficient data for risk assessment',
      lastUpdated: new Date(),
    };
  }

  const patterns: RiskPattern[] = [];
  let riskScore = 0;

  // Check 1: Time of day pattern
  const timeOfDayAnalysis = analyzeTimeOfDay(patientDoses);
  if (timeOfDayAnalysis) {
    patterns.push(timeOfDayAnalysis);
    riskScore += timeOfDayAnalysis.confidence * 25;
  }

  // Check 2: Day of week pattern
  const dayOfWeekAnalysis = analyzeDayOfWeek(patientDoses);
  if (dayOfWeekAnalysis) {
    patterns.push(dayOfWeekAnalysis);
    riskScore += dayOfWeekAnalysis.confidence * 25;
  }

  // Check 3: Declining trend
  const trendAnalysis = analyzeTrend(patientDoses);
  if (trendAnalysis) {
    patterns.push(trendAnalysis);
    riskScore += trendAnalysis.confidence * 25;
  }

  // Check 4: Irregular pattern
  const irregularAnalysis = analyzeIrregularity(patientDoses);
  if (irregularAnalysis) {
    patterns.push(irregularAnalysis);
    riskScore += irregularAnalysis.confidence * 25;
  }

  // Determine risk level based on score and current adherence
  const adherenceWeight = (100 - patient.adherenceRate) * 0.3;
  const finalScore = Math.min(100, (riskScore / patterns.length + adherenceWeight) || patient.adherenceRate);
  
  let riskLevel: RiskLevel;
  if (finalScore >= 70) {
    riskLevel = 'high';
  } else if (finalScore >= 40) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'low';
  }

  const recommendation = generateRecommendation(riskLevel, patterns, patient);

  return {
    patientId: patient.id,
    riskLevel,
    score: Math.round(finalScore),
    patterns,
    recommendation,
    lastUpdated: new Date(),
  };
}

/**
 * Detect if patient misses doses at specific times of day
 */
function analyzeTimeOfDay(doseRecords: DoseRecord[]): RiskPattern | null {
  const missedByHour: Record<number, number> = {};
  const totalByHour: Record<number, number> = {};

  doseRecords.forEach(dose => {
    const hour = dose.date.getHours();
    totalByHour[hour] = (totalByHour[hour] || 0) + 1;
    
    if (dose.status === 'missed') {
      missedByHour[hour] = (missedByHour[hour] || 0) + 1;
    }
  });

  // Find hour with highest miss rate
  let problematicHour = -1;
  let maxMissRate = 0;

  Object.keys(totalByHour).forEach(hour => {
    const hourNum = parseInt(hour);
    const missRate = missedByHour[hourNum] ? missedByHour[hourNum] / totalByHour[hourNum] : 0;
    if (missRate > maxMissRate && totalByHour[hourNum] >= 3) {
      maxMissRate = missRate;
      problematicHour = hourNum;
    }
  });

  if (maxMissRate >= 0.4 && problematicHour !== -1) {
    const hourStr = problematicHour.toString().padStart(2, '0') + ':00';
    return {
      type: 'time_of_day',
      confidence: Math.min(1, maxMissRate),
      description: `Often misses doses around ${hourStr}`,
      suggestedIntervention: `Send earlier reminders at ${(problematicHour - 1).toString().padStart(2, '0')}:00 to provide more time`,
    };
  }

  return null;
}

/**
 * Detect if patient misses doses on specific days of week
 */
function analyzeDayOfWeek(doseRecords: DoseRecord[]): RiskPattern | null {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const missedByDay: Record<number, number> = {};
  const totalByDay: Record<number, number> = {};

  doseRecords.forEach(dose => {
    const day = dose.date.getDay();
    totalByDay[day] = (totalByDay[day] || 0) + 1;
    
    if (dose.status === 'missed') {
      missedByDay[day] = (missedByDay[day] || 0) + 1;
    }
  });

  // Find day with highest miss rate
  let problematicDay = -1;
  let maxMissRate = 0;

  Object.keys(totalByDay).forEach(day => {
    const dayNum = parseInt(day);
    const missRate = missedByDay[dayNum] ? missedByDay[dayNum] / totalByDay[dayNum] : 0;
    if (missRate > maxMissRate && totalByDay[dayNum] >= 2) {
      maxMissRate = missRate;
      problematicDay = dayNum;
    }
  });

  if (maxMissRate >= 0.5 && problematicDay !== -1) {
    return {
      type: 'day_of_week',
      confidence: Math.min(1, maxMissRate),
      description: `Often misses doses on ${dayNames[problematicDay]}s`,
      suggestedIntervention: `Schedule family check-in calls on ${dayNames[problematicDay]}s or increase reminder frequency`,
    };
  }

  return null;
}

/**
 * Detect declining trend in adherence
 */
function analyzeTrend(doseRecords: DoseRecord[]): RiskPattern | null {
  if (doseRecords.length < 7) return null;

  // Split into two halves and compare
  const mid = Math.floor(doseRecords.length / 2);
  const firstHalf = doseRecords.slice(0, mid);
  const secondHalf = doseRecords.slice(mid);

  const firstRate = firstHalf.filter(d => d.status === 'taken').length / firstHalf.length;
  const secondRate = secondHalf.filter(d => d.status === 'taken').length / secondHalf.length;

  const decline = firstRate - secondRate;
  
  if (decline > 0.15) { // More than 15% decline
    return {
      type: 'declining_trend',
      confidence: Math.min(1, decline / 0.3),
      description: `Adherence declining over time (was ${(firstRate * 100).toFixed(0)}%, now ${(secondRate * 100).toFixed(0)}%)`,
      suggestedIntervention: 'Increase ASHA worker outreach and consider changing reminder strategy',
    };
  }

  return null;
}

/**
 * Detect irregular/unpredictable patterns
 */
function analyzeIrregularity(doseRecords: DoseRecord[]): RiskPattern | null {
  if (doseRecords.length < 10) return null;

  const missedIndexes = doseRecords
    .map((d, i) => d.status === 'missed' ? i : -1)
    .filter(i => i !== -1);

  if (missedIndexes.length === 0) return null;

  // Calculate gaps between missed doses
  const gaps: number[] = [];
  for (let i = 1; i < missedIndexes.length; i++) {
    gaps.push(missedIndexes[i] - missedIndexes[i - 1]);
  }

  // High variance in gaps indicates irregular pattern
  if (gaps.length > 2) {
    const mean = gaps.reduce((a, b) => a + b) / gaps.length;
    const variance = gaps.reduce((sum, gap) => sum + Math.pow(gap - mean, 2), 0) / gaps.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev > mean * 0.5) { // High variance
      return {
        type: 'irregular_pattern',
        confidence: Math.min(1, stdDev / (mean * 2)),
        description: 'Irregular/unpredictable miss pattern detected',
        suggestedIntervention: 'Increase monitoring frequency and provide daily reminders via multiple channels',
      };
    }
  }

  return null;
}

/**
 * Generate personalized recommendation based on risk level and patterns
 */
function generateRecommendation(
  riskLevel: RiskLevel,
  patterns: RiskPattern[],
  patient: Patient
): string {
  if (riskLevel === 'high') {
    const interventions = patterns.map(p => p.suggestedIntervention);
    return `HIGH RISK: ${interventions[0] || 'Increase monitoring and ASHA worker visits. Consider video call confirmations.'}`;
  } else if (riskLevel === 'medium') {
    return 'MEDIUM RISK: Monitor closely. Increase reminder frequency and family notifications.';
  } else {
    return 'LOW RISK: Patient is adhering well. Continue current support level.';
  }
}

/**
 * Get high-risk patients for dashboard display
 */
export function getHighRiskPatients(
  patients: Patient[],
  doseRecords: DoseRecord[]
): RiskAssessment[] {
  return patients
    .map(patient => analyzePatientRisk(patient, doseRecords))
    .filter(assessment => assessment.riskLevel === 'high' || assessment.riskLevel === 'medium')
    .sort((a, b) => b.score - a.score);
}
