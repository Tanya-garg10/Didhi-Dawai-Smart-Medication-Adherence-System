import { OverviewCards } from '@/components/dashboard/overview-cards';
import { AdherenceChart } from '@/components/dashboard/adherence-chart';
import { PatientTable } from '@/components/dashboard/patient-table';
import { mockPatients, adherenceData, villageAnalytics } from '@/lib/mock-data';

export default function Dashboard() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your adherence overview.</p>
      </div>

      {/* Overview Cards */}
      <OverviewCards 
        totalPatients={villageAnalytics.totalPatients}
        averageAdherence={villageAnalytics.averageAdherence}
        activeAlerts={villageAnalytics.activeAlerts}
      />

      {/* Charts and Tables */}
      <div className="space-y-6">
        <AdherenceChart data={adherenceData} />
        <PatientTable patients={mockPatients} />
      </div>
    </div>
  );
}
