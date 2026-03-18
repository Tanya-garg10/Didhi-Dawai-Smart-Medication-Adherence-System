'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { villageAnalytics, mockPatients } from '@/lib/mock-data';
import { TrendingUp, Users, CheckCircle, AlertCircle } from 'lucide-react';

const performanceData = [
  { range: '0-25%', count: 2 },
  { range: '25-50%', count: 3 },
  { range: '50-75%', count: 8 },
  { range: '75-90%', count: 12 },
  { range: '90-100%', count: 18 },
];

const monthlyTrend = [
  { month: 'Jan', adherence: 78, patients: 120 },
  { month: 'Feb', adherence: 82, patients: 135 },
  { month: 'Mar', adherence: 88, patients: 156 },
  { month: 'Apr', adherence: 85, patients: 148 },
  { month: 'May', adherence: 90, patients: 165 },
  { month: 'Jun', adherence: 88, patients: 156 },
];

const conditionStats = [
  { name: 'Diabetes', value: 32 },
  { name: 'Hypertension', value: 28 },
  { name: 'Asthma', value: 18 },
  { name: 'Heart Disease', value: 15 },
  { name: 'Others', value: 63 },
];

const COLORS = ['#0066CC', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function AnalyticsPage() {
  const excellentAdherence = mockPatients.filter(p => p.adherenceRate >= 90).length;
  const goodAdherence = mockPatients.filter(p => p.adherenceRate >= 75 && p.adherenceRate < 90).length;
  const needsAttention = mockPatients.filter(p => p.adherenceRate < 75).length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>
        <p className="text-gray-600 mt-1">Village-wide medication adherence overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Total Patients</CardTitle>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{villageAnalytics.totalPatients}</p>
            <p className="text-xs text-gray-600 mt-1">Active patients</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-green-50 to-green-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Avg Adherence</CardTitle>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{villageAnalytics.averageAdherence}%</p>
            <p className="text-xs text-gray-600 mt-1">Village compliance</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-orange-50 to-orange-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Missed Doses</CardTitle>
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{villageAnalytics.missedDosesToday}</p>
            <p className="text-xs text-gray-600 mt-1">Today</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-purple-50 to-purple-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Completed</CardTitle>
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{villageAnalytics.treatmentsCompleted}</p>
            <p className="text-xs text-gray-600 mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Monthly Trend</CardTitle>
            <CardDescription>Adherence rate trend over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="adherence" 
                  stroke="#0066CC" 
                  strokeWidth={2}
                  dot={{ fill: '#0066CC', r: 4 }}
                  name="Adherence %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Distribution */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Adherence Distribution</CardTitle>
            <CardDescription>Patients by adherence rate range</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]} name="Number of Patients" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* More Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Condition Distribution */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Conditions by Patient Count</CardTitle>
            <CardDescription>Breakdown of medical conditions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={conditionStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {conditionStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Adherence Summary */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Adherence Summary</CardTitle>
            <CardDescription>Patient categorization by compliance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Excellent (90-100%)</span>
                <Badge className="bg-green-100 text-green-800">{excellentAdherence} patients</Badge>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-600" style={{ width: `${(excellentAdherence / mockPatients.length) * 100}%` }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Good (75-90%)</span>
                <Badge className="bg-yellow-100 text-yellow-800">{goodAdherence} patients</Badge>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500" style={{ width: `${(goodAdherence / mockPatients.length) * 100}%` }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Needs Attention (&lt;75%)</span>
                <Badge className="bg-red-100 text-red-800">{needsAttention} patients</Badge>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-600" style={{ width: `${(needsAttention / mockPatients.length) * 100}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Insights */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-indigo-50 to-indigo-100">
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
            <p className="text-gray-700">
              The village-wide adherence rate is <span className="font-semibold">{villageAnalytics.averageAdherence}%</span>, showing strong compliance across monitored patients.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-green-600 mt-1.5 flex-shrink-0" />
            <p className="text-gray-700">
              <span className="font-semibold">{excellentAdherence}</span> patients maintain excellent adherence rates above 90%, setting a positive trend.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-orange-600 mt-1.5 flex-shrink-0" />
            <p className="text-gray-700">
              Focus on <span className="font-semibold">{needsAttention}</span> patients with lower adherence through targeted interventions and family support.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
