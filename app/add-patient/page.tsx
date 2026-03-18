'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function AddPatientPage() {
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
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        age: '',
        condition: '',
        medicineTime: '',
        dosesPerDay: '1',
        treatmentDurationDays: '180',
        familyContact: '',
      });
    }, 3000);
  };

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
        <h1 className="text-3xl font-bold text-gray-900">Add New Patient</h1>
        <p className="text-gray-600 mt-1">Register a new patient for adherence monitoring</p>
      </div>

      {/* Form */}
      <Card className="border-0 shadow-sm max-w-2xl">
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
          <CardDescription>Fill in the patient's details to begin monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Patient Added Successfully!</h3>
              <p className="text-gray-600 mb-6">The patient has been added to the system and monitoring will begin.</p>
              <Link href="/patients">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  View All Patients
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-gray-700">Patient Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-gray-700">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="age" className="text-gray-700">Age *</Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="Age in years"
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="condition" className="text-gray-700">Condition *</Label>
                    <Input
                      id="condition"
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      placeholder="e.g., Diabetes, Hypertension"
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* Medicine Schedule */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Medicine Schedule</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="medicineTime" className="text-gray-700">Medicine Time *</Label>
                    <Input
                      id="medicineTime"
                      name="medicineTime"
                      type="time"
                      value={formData.medicineTime}
                      onChange={handleChange}
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dosesPerDay" className="text-gray-700">Doses per Day *</Label>
                    <select
                      id="dosesPerDay"
                      name="dosesPerDay"
                      value={formData.dosesPerDay}
                      onChange={handleChange}
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
                    >
                      <option value="1">1 dose</option>
                      <option value="2">2 doses</option>
                      <option value="3">3 doses</option>
                      <option value="4">4 doses</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="treatmentDurationDays" className="text-gray-700">Treatment Duration (Days) *</Label>
                    <Input
                      id="treatmentDurationDays"
                      name="treatmentDurationDays"
                      type="number"
                      value={formData.treatmentDurationDays}
                      onChange={handleChange}
                      placeholder="Number of days"
                      required
                      className="mt-1 border-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Emergency Contact</h3>
                <div>
                  <Label htmlFor="familyContact" className="text-gray-700">Family Contact Name</Label>
                  <Input
                    id="familyContact"
                    name="familyContact"
                    value={formData.familyContact}
                    onChange={handleChange}
                    placeholder="Name of family member or guardian"
                    className="mt-1 border-gray-300"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Add Patient
                </Button>
                <Link href="/patients">
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
