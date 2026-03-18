import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { mockPatients } from '@/lib/mock-data';
import { Eye, Edit } from 'lucide-react';

export default function PatientsPage() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-600 mt-1">Manage and monitor patient information</p>
        </div>
        <Link href="/add-patient">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + Add New Patient
          </Button>
        </Link>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockPatients.map((patient) => (
          <Card key={patient.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{patient.name}</CardTitle>
                  <CardDescription className="text-sm">{patient.condition}</CardDescription>
                </div>
                <Badge 
                  className={`${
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
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-medium text-gray-900">{patient.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Age</p>
                  <p className="font-medium text-gray-900">{patient.age} yrs</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Adherence</p>
                  <p className="font-medium text-green-600">{patient.adherenceRate}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Streak</p>
                  <p className="font-medium text-blue-600">{patient.streak} days</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-2">Adherence Progress</p>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${patient.adherenceRate >= 90 ? 'bg-green-600' : patient.adherenceRate >= 75 ? 'bg-yellow-500' : 'bg-red-600'}`}
                    style={{ width: `${patient.adherenceRate}%` }}
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Link href={`/patients/${patient.id}`} className="flex-1">
                  <Button variant="outline" className="w-full" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
