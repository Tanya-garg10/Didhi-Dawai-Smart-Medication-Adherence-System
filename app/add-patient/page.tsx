'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { usePatients } from '@/hooks/use-patients';

export default function AddPatientPage() {
  const router = useRouter();
  const { addPatient } = usePatients();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    condition: '',
    medicineTime: '',
    dosesPerDay: '1',
    treatmentDurationDays: '180',
    familyContact: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPatient({
      name: formData.name,
      phone: formData.phone,
      age: Number(formData.age),
      condition: formData.condition,
      medicineTime: formData.medicineTime,
      dosesPerDay: Number(formData.dosesPerDay),
      treatmentDurationDays: Number(formData.treatmentDurationDays),
      familyContact: formData.familyContact || undefined,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8">
        <Card className="border-0 shadow-sm max-w-2xl">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Patient Added Successfully!</h3>
            <p className="text-gray-600 mb-6">The patient has been registered and monitoring will begin.</p>
            <div className="flex gap-3">
              <Link href="/patients">
                <Button className="bg-blue-600 hover:bg-blue-700">View All Patients</Button>
              </Link>
              <Button variant="outline" onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', phone: '', age: '', condition: '', medicineTime: '', dosesPerDay: '1', treatmentDurationDays: '180', familyContact: '' });
              }}>
                Add Another
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <Link href="/patients">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Add New Patient</h1>
        <p className="text-gray-600 mt-1">Register a new patient for adherence monitoring</p>
      </div>

      <Card className="border-0 shadow-sm max-w-2xl">
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
          <CardDescription>Fill in the patient's details to begin monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Patient Name *</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Full name" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="age">Age *</Label>
                  <Input id="age" name="age" type="number" min="1" max="120" value={formData.age} onChange={handleChange} placeholder="Age in years" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="condition">Condition *</Label>
                  <Input id="condition" name="condition" value={formData.condition} onChange={handleChange} placeholder="e.g., Diabetes, Hypertension" required className="mt-1" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Medicine Schedule</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="medicineTime">Medicine Time *</Label>
                  <Input id="medicineTime" name="medicineTime" type="time" value={formData.medicineTime} onChange={handleChange} required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="dosesPerDay">Doses per Day *</Label>
                  <select id="dosesPerDay" name="dosesPerDay" value={formData.dosesPerDay} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900">
                    <option value="1">1 dose</option>
                    <option value="2">2 doses</option>
                    <option value="3">3 doses</option>
                    <option value="4">4 doses</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="treatmentDurationDays">Treatment Duration (Days) *</Label>
                  <Input id="treatmentDurationDays" name="treatmentDurationDays" type="number" min="1" value={formData.treatmentDurationDays} onChange={handleChange} required className="mt-1" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Emergency Contact</h3>
              <div>
                <Label htmlFor="familyContact">Family Contact Name</Label>
                <Input id="familyContact" name="familyContact" value={formData.familyContact} onChange={handleChange} placeholder="Name of family member or guardian" className="mt-1" />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Add Patient</Button>
              <Link href="/patients">
                <Button variant="outline" type="button">Cancel</Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
