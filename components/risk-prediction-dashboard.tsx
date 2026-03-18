'use client';

import { mockPatients, mockDoses } from '@/lib/mock-data';
import { getHighRiskPatients } from '@/lib/risk-prediction';
import { Card } from '@/components/ui/card';
import { AlertTriangle, TrendingDown, Clock, Calendar } from 'lucide-react';

export function RiskPredictionDashboard() {
  const highRiskPatients = getHighRiskPatients(mockPatients, mockDoses);

  if (highRiskPatients.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-600" />
        High-Risk Patients Requiring Intervention
      </h3>
      
      <div className="grid gap-4">
        {highRiskPatients.slice(0, 5).map(assessment => {
          const patient = mockPatients.find(p => p.id === assessment.patientId);
          if (!patient) return null;

          return (
            <Card key={assessment.patientId} className="p-4 border-l-4 border-red-600">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{patient.name}</h4>
                  <p className="text-sm text-gray-600">{patient.condition}</p>
                </div>
                <div className={`px-3 py-1 rounded-full font-semibold text-sm ${
                  assessment.riskLevel === 'high'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {assessment.riskLevel.toUpperCase()} RISK ({assessment.score}/100)
                </div>
              </div>

              {/* Patterns */}
              {assessment.patterns.length > 0 && (
                <div className="space-y-2 mb-3 p-3 bg-gray-50 rounded">
                  {assessment.patterns.map((pattern, idx) => (
                    <div key={idx} className="text-sm">
                      <div className="flex items-center gap-2 text-gray-700">
                        {pattern.type === 'time_of_day' && <Clock className="w-4 h-4" />}
                        {pattern.type === 'day_of_week' && <Calendar className="w-4 h-4" />}
                        {pattern.type === 'declining_trend' && <TrendingDown className="w-4 h-4" />}
                        <span className="font-medium">{pattern.description}</span>
                      </div>
                      <p className="text-gray-600 ml-6 text-xs mt-1">{pattern.suggestedIntervention}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Recommendation */}
              <div className="p-2 bg-red-50 border border-red-200 rounded text-sm text-red-800">
                <strong>Action:</strong> {assessment.recommendation}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
