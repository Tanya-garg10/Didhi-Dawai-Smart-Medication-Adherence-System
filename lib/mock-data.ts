export interface Patient {
  id: string;
  name: string;
  phone: string;
  age: number;
  condition: string;
  medicineTime: string;
  dosesPerDay: number;
  treatmentDurationDays: number;
  adherenceRate: number;
  lastDoseStatus: 'taken' | 'missed' | 'pending';
  streak: number;
  familyContact?: string;
  createdAt: Date;
}

export interface DoseRecord {
  id: string;
  patientId: string;
  date: Date;
  status: 'taken' | 'missed' | 'pending';
  confirmedAt?: Date;
  notes?: string;
}

export interface Alert {
  id: string;
  patientId: string;
  type: 'missed_dose' | 'streak_broken' | 'treatment_complete';
  message: string;
  severity: 'low' | 'medium' | 'high';
  read: boolean;
  createdAt: Date;
}

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    age: 45,
    condition: 'Hypertension',
    medicineTime: '08:00 AM',
    dosesPerDay: 1,
    treatmentDurationDays: 180,
    adherenceRate: 92,
    lastDoseStatus: 'taken',
    streak: 15,
    familyContact: 'Rajesh Sharma',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Meena Gupta',
    phone: '+91 97654 32109',
    age: 52,
    condition: 'Diabetes',
    medicineTime: '07:30 AM',
    dosesPerDay: 2,
    treatmentDurationDays: 365,
    adherenceRate: 85,
    lastDoseStatus: 'taken',
    streak: 8,
    familyContact: 'Arun Gupta',
    createdAt: new Date('2024-02-10'),
  },
  {
    id: '3',
    name: 'Ramesh Patel',
    phone: '+91 96543 21098',
    age: 58,
    condition: 'Asthma',
    medicineTime: '09:00 AM',
    dosesPerDay: 1,
    treatmentDurationDays: 365,
    adherenceRate: 78,
    lastDoseStatus: 'missed',
    streak: 0,
    familyContact: 'Sunita Patel',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    name: 'Anita Das',
    phone: '+91 95432 10987',
    age: 38,
    condition: 'Thyroid',
    medicineTime: '08:30 AM',
    dosesPerDay: 1,
    treatmentDurationDays: 180,
    adherenceRate: 95,
    lastDoseStatus: 'taken',
    streak: 22,
    familyContact: 'Vikram Das',
    createdAt: new Date('2024-02-01'),
  },
  {
    id: '5',
    name: 'Suresh Singh',
    phone: '+91 94321 09876',
    age: 62,
    condition: 'Heart Disease',
    medicineTime: '07:00 AM',
    dosesPerDay: 2,
    treatmentDurationDays: 365,
    adherenceRate: 88,
    lastDoseStatus: 'taken',
    streak: 12,
    familyContact: 'Priya Singh',
    createdAt: new Date('2023-12-15'),
  },
];

export const mockDoses: DoseRecord[] = [
  {
    id: '1',
    patientId: '1',
    date: new Date('2024-03-18'),
    status: 'taken',
    confirmedAt: new Date('2024-03-18T08:15'),
  },
  {
    id: '2',
    patientId: '1',
    date: new Date('2024-03-17'),
    status: 'taken',
    confirmedAt: new Date('2024-03-17T08:10'),
  },
  {
    id: '3',
    patientId: '2',
    date: new Date('2024-03-18'),
    status: 'taken',
    confirmedAt: new Date('2024-03-18T07:45'),
  },
  {
    id: '4',
    patientId: '3',
    date: new Date('2024-03-18'),
    status: 'missed',
  },
  {
    id: '5',
    patientId: '4',
    date: new Date('2024-03-18'),
    status: 'taken',
    confirmedAt: new Date('2024-03-18T08:35'),
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    patientId: '3',
    type: 'missed_dose',
    message: 'Ramesh Patel missed today\'s 9:00 AM dose',
    severity: 'high',
    read: false,
    createdAt: new Date('2024-03-18T09:30'),
  },
  {
    id: '2',
    patientId: '3',
    type: 'streak_broken',
    message: 'Ramesh Patel\'s 3-day streak has been broken',
    severity: 'medium',
    read: false,
    createdAt: new Date('2024-03-18T09:31'),
  },
  {
    id: '3',
    patientId: '2',
    type: 'missed_dose',
    message: 'Meena Gupta missed the evening dose',
    severity: 'high',
    read: true,
    createdAt: new Date('2024-03-17T19:00'),
  },
  {
    id: '4',
    patientId: '4',
    type: 'treatment_complete',
    message: 'Anita Das completed 30 consecutive doses',
    severity: 'low',
    read: true,
    createdAt: new Date('2024-03-16T10:00'),
  },
];

export const adherenceData = [
  { day: 'Mon', rate: 88 },
  { day: 'Tue', rate: 90 },
  { day: 'Wed', rate: 85 },
  { day: 'Thu', rate: 92 },
  { day: 'Fri', rate: 89 },
  { day: 'Sat', rate: 86 },
  { day: 'Sun', rate: 91 },
];

export const villageAnalytics = {
  totalPatients: 156,
  averageAdherence: 88,
  missedDosesToday: 12,
  treatmentsCompleted: 24,
  activeAlerts: 5,
};
