'use client';

import { useState } from 'react';
import { mockPatients, mockDoses } from '@/lib/mock-data';
import { generateWeeklyReport, generateMonthlyReport, formatReportForExport } from '@/lib/health-reports';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function ReportsPage() {
  const [selectedPatient, setSelectedPatient] = useState(mockPatients[0].id);
  const [reportType, setReportType] = useState<'weekly' | 'monthly'>('weekly');

  const patient = mockPatients.find(p => p.id === selectedPatient);
  if (!patient) return null;

  const report = reportType === 'weekly'
    ? generateWeeklyReport(patient, mockDoses)
    : generateMonthlyReport(patient, mockDoses);

  const handleExportPDF = () => {
    const content = formatReportForExport(report);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Health Report - ${patient.name}</title>
          <style>
            body { font-family: monospace; padding: 40px; white-space: pre-wrap; font-size: 14px; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Health Reports</h1>
        <p className="text-gray-600 mt-1">Personalized adherence insights and recommendations</p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Patient</label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {mockPatients.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Report Period</label>
          <div className="flex gap-2">
            {(['weekly', 'monthly'] as const).map(type => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${reportType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Summary */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Summary</h2>
        <p className="text-gray-700 mb-4">{report.summary}</p>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Adherence Rate</p>
            <p className="text-3xl font-bold text-green-600">{report.adherencePercentage}%</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Doses Confirmed</p>
            <p className="text-3xl font-bold text-blue-600">{report.confirmedDoses}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Doses Missed</p>
            <p className="text-3xl font-bold text-red-600">{report.missedDoses}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Improvement</p>
            <p className={`text-3xl font-bold ${report.improvementTrend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {report.improvementTrend > 0 ? '+' : ''}{report.improvementTrend}%
            </p>
          </div>
        </div>
      </Card>

      {/* Daily Breakdown Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Adherence</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={report.dailyBreakdown}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="adherenceRate" fill="#10B981" name="Adherence %" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
        <ul className="space-y-3">
          {report.recommendations.map((rec, idx) => (
            <li key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold">
                {idx + 1}
              </span>
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Export Option */}
      <button onClick={handleExportPDF} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors">
        Export Report as PDF
      </button>
    </div>
  );
}
