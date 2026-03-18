import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockAlerts, mockPatients } from '@/lib/mock-data';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

function getAlertIcon(type: string) {
  switch (type) {
    case 'missed_dose':
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    case 'streak_broken':
      return <AlertCircle className="w-5 h-5 text-orange-600" />;
    case 'treatment_complete':
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    default:
      return <Info className="w-5 h-5 text-blue-600" />;
  }
}

function getSeverityBadge(severity: string) {
  switch (severity) {
    case 'high':
      return <Badge className="bg-red-100 text-red-800">High Priority</Badge>;
    case 'medium':
      return <Badge className="bg-orange-100 text-orange-800">Medium Priority</Badge>;
    case 'low':
      return <Badge className="bg-blue-100 text-blue-800">Low Priority</Badge>;
    default:
      return <Badge>Unknown</Badge>;
  }
}

export default function AlertsPage() {
  const unreadAlerts = mockAlerts.filter(a => !a.read);
  const readAlerts = mockAlerts.filter(a => a.read);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
        <p className="text-gray-600 mt-1">Monitor urgent patient adherence issues</p>
      </div>

      {/* Unread Alerts */}
      {unreadAlerts.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              Unread Alerts ({unreadAlerts.length})
            </h2>
          </div>
          {unreadAlerts.map((alert) => {
            const patient = mockPatients.find(p => p.id === alert.patientId);
            return (
              <Card key={alert.id} className="border-l-4 border-l-red-600 shadow-sm hover:shadow-md transition-shadow bg-red-50">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{alert.message}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Patient: <span className="font-medium">{patient?.name || 'Unknown'}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(alert.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {getSeverityBadge(alert.severity)}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Read Alerts */}
      {readAlerts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-gray-900">Recent Activity ({readAlerts.length})</h2>
          {readAlerts.map((alert) => {
            const patient = mockPatients.find(p => p.id === alert.patientId);
            return (
              <Card key={alert.id} className="border-0 shadow-sm opacity-75 hover:opacity-100 transition-opacity">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="font-medium text-gray-700">{alert.message}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Patient: <span className="font-medium">{patient?.name || 'Unknown'}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(alert.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {getSeverityBadge(alert.severity)}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {mockAlerts.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <p className="text-gray-600">All systems normal. No active alerts.</p>
        </div>
      )}

      {/* Alert Summary */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-blue-100">
        <CardHeader>
          <CardTitle className="text-lg">Alert Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-2xl font-bold text-red-600">{mockAlerts.filter(a => a.severity === 'high').length}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Medium Priority</p>
                <p className="text-2xl font-bold text-orange-600">{mockAlerts.filter(a => a.severity === 'medium').length}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Low Priority</p>
                <p className="text-2xl font-bold text-blue-600">{mockAlerts.filter(a => a.severity === 'low').length}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
