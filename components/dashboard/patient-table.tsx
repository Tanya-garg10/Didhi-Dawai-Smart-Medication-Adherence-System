import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import type { Patient } from '@/lib/mock-data';

interface PatientTableProps {
  patients: Patient[];
}

function getStatusBadge(status: 'taken' | 'missed' | 'pending') {
  switch (status) {
    case 'taken':
      return (
        <Badge className="bg-green-100 text-green-800 flex items-center gap-1 w-fit">
          <CheckCircle className="w-3 h-3" />
          Taken
        </Badge>
      );
    case 'missed':
      return (
        <Badge className="bg-red-100 text-red-800 flex items-center gap-1 w-fit">
          <XCircle className="w-3 h-3" />
          Missed
        </Badge>
      );
    case 'pending':
      return (
        <Badge className="bg-yellow-100 text-yellow-800 flex items-center gap-1 w-fit">
          <Clock className="w-3 h-3" />
          Pending
        </Badge>
      );
  }
}

export function PatientTable({ patients }: PatientTableProps) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Patient Activity</CardTitle>
        <CardDescription>Last dose status for monitored patients</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Condition</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Adherence</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Last Dose</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Streak</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{patient.name}</p>
                      <p className="text-xs text-gray-500">{patient.phone}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{patient.condition}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${patient.adherenceRate >= 90 ? 'bg-green-600' : patient.adherenceRate >= 75 ? 'bg-yellow-500' : 'bg-red-600'}`}
                          style={{ width: `${patient.adherenceRate}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{patient.adherenceRate}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {getStatusBadge(patient.lastDoseStatus)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-blue-600">{patient.streak}</span>
                      <span className="text-xs text-gray-500">days</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
