import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { mockPatients } from '@/lib/mock-data';
import { ArrowLeft, Phone, Users, Pill, Calendar, TrendingUp } from 'lucide-react';

interface PatientDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PatientDetailPage({ params }: PatientDetailPageProps) {
  const { id } = await params;
  const patient = mockPatients.find(p => p.id === id);

  if (!patient) {
    return (
      <div className="p-8">
        <Link href="/patients">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </Link>
        <div className="text-center py-12">
          <p className="text-gray-600">Patient not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <Link href="/patients">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{patient.name}</h1>
            <p className="text-gray-600 mt-1">{patient.condition}</p>
          </div>
          <Badge 
            className={`text-base py-1 px-3 ${
              patient.lastDoseStatus === 'taken' 
                ? 'bg-green-100 text-green-800' 
                : patient.lastDoseStatus === 'missed'
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            {patient.lastDoseStatus.charAt(0).toUpperCase() + patient.lastDoseStatus.slice(1)}
          </Badge>
        </div>
      </div>

      {/* Key Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Age</CardTitle>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{patient.age}</p>
            <p className="text-xs text-gray-600">years old</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-green-50 to-green-100">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Adherence</CardTitle>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{patient.adherenceRate}%</p>
            <p className="text-xs text-gray-600">compliance rate</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-purple-50 to-purple-100">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Streak</CardTitle>
              <Pill className="w-4 h-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{patient.streak}</p>
            <p className="text-xs text-gray-600">consecutive days</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-gradient-to-br from-orange-50 to-orange-100">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-700">Duration</CardTitle>
              <Calendar className="w-4 h-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">{patient.treatmentDurationDays}</p>
            <p className="text-xs text-gray-600">days total</p>
          </CardContent>
        </Card>
      </div>

      {/* Patient Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="font-medium text-gray-900">{patient.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Family Contact</p>
                <p className="font-medium text-gray-900">{patient.familyContact || 'Not specified'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Pill className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Condition</p>
                <p className="font-medium text-gray-900">{patient.condition}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Medicine Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Medicine Time</p>
                <p className="font-medium text-gray-900">{patient.medicineTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Pill className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Doses per Day</p>
                <p className="font-medium text-gray-900">{patient.dosesPerDay}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Treatment Duration</p>
                <p className="font-medium text-gray-900">{patient.treatmentDurationDays} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medicine Timeline */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Recent Dose History</CardTitle>
          <CardDescription>Last 7 days of medicine intake</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[6, 5, 4, 3, 2, 1, 0].map((daysAgo) => {
              const date = new Date();
              date.setDate(date.getDate() - daysAgo);
              const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
              
              // Randomly assign status for demo
              const statuses = ['taken', 'taken', 'taken', 'missed', 'taken'] as const;
              const status = statuses[Math.floor(Math.random() * statuses.length)];
              
              return (
                <div key={daysAgo} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      status === 'taken' ? 'bg-green-600' : 'bg-red-600'
                    }`} />
                    <span className="font-medium text-gray-900">{dateStr}</span>
                    <span className="text-sm text-gray-500">{patient.medicineTime}</span>
                  </div>
                  <Badge 
                    className={`${
                      status === 'taken' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
