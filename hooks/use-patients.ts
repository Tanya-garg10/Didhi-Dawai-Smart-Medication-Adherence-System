'use client';

import { useState, useEffect } from 'react';
import { Patient, mockPatients } from '@/lib/mock-data';

const STORAGE_KEY = 'didhi-dawai-patients';

export function usePatients() {
    const [patients, setPatients] = useState<Patient[]>([]);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored) as Patient[];
                // revive Date objects
                setPatients(parsed.map(p => ({ ...p, createdAt: new Date(p.createdAt) })));
            } else {
                setPatients(mockPatients);
            }
        } catch {
            setPatients(mockPatients);
        }
    }, []);

    const addPatient = (data: Omit<Patient, 'id' | 'adherenceRate' | 'lastDoseStatus' | 'streak' | 'createdAt'>) => {
        const newPatient: Patient = {
            ...data,
            id: Date.now().toString(),
            adherenceRate: 0,
            lastDoseStatus: 'pending',
            streak: 0,
            createdAt: new Date(),
        };
        setPatients(prev => {
            const updated = [...prev, newPatient];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
        });
        return newPatient;
    };

    return { patients, addPatient };
}
