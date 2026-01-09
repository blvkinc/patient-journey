import { create } from 'zustand';
import type { Patient, Visit, Milestone } from '../types';
import { MOCK_DATA } from '../data/mockData';

interface PatientState {
    patient: Patient;
    visits: Visit[];
    milestones: Milestone[];
    isAuthenticated: boolean;
    login: (email: string) => void;
    logout: () => void;
    setInsuranceType: (type: 'standard' | 'medi-cal') => void;
    markVisitCompleted: (visitId: string) => void;
    updatePatient: (updates: Partial<Patient>) => void;

    // Settings & Notifications
    settings: {
        emailNotifications: boolean;
        pushNotifications: boolean;
        darkMode: boolean;
        highContrast: boolean;
        largeText: boolean;
    };
    notifications: Array<{ id: string; title: string; message: string; date: string; read: boolean }>;
    toggleSetting: (setting: 'emailNotifications' | 'pushNotifications' | 'darkMode' | 'highContrast' | 'largeText') => void;
    markNotificationRead: (id: string) => void;
    clearNotifications: () => void;
}

export const usePatientStore = create<PatientState>((set) => ({
    patient: MOCK_DATA.patient,
    visits: MOCK_DATA.visits,
    milestones: MOCK_DATA.milestones,
    isAuthenticated: false,
    settings: {
        emailNotifications: true,
        pushNotifications: true,
        darkMode: false,
        highContrast: false,
        largeText: false,
    },
    notifications: [
        { id: '1', title: 'Welcome!', message: 'Welcome to your care journey. Complete your profile to get started.', date: new Date().toISOString(), read: false },
        { id: '2', title: 'Appointment Reminder', message: 'Your initial consultation is available for scheduling.', date: new Date(Date.now() - 86400000).toISOString(), read: false },
    ],

    login: () => set({ isAuthenticated: true }),
    logout: () => set({ isAuthenticated: false }),
    setInsuranceType: (type) => set((state) => ({
        patient: { ...state.patient, insuranceType: type }
    })),
    markVisitCompleted: (visitId) => set((state) => ({
        visits: state.visits.map((v) =>
            v.id === visitId ? { ...v, status: 'completed', completedDate: new Date().toISOString() } : v
        )
    })),
    updatePatient: (updates) => set((state) => ({
        patient: { ...state.patient, ...updates }
    })),
    toggleSetting: (setting) => set((state) => ({
        settings: { ...state.settings, [setting]: !state.settings[setting] }
    })),
    markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
    })),
    clearNotifications: () => set({ notifications: [] }),
}));
