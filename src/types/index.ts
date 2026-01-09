export interface Patient {
    id: string;
    name: string;
    dueDate: string; // ISO date
    insuranceType: 'standard' | 'medi-cal';
    carePathway: 'labor_delivery' | 'pregnancy_loss';
    currentWeek: number; // weeks pregnant or postpartum (negative = postpartum)
}

export interface Doula {
    id: string;
    name: string;
    photo: string;
    languages: string[];
}

export interface Visit {
    id: string;
    type: 'initial' | 'prenatal_postpartum' | 'extended_postpartum' | 'labor_delivery' | 'pregnancy_loss' | 'additional_postpartum';
    visitNumber: number; // e.g., 3 of 8
    totalOfType: number; // e.g., 8
    status: 'available' | 'scheduled' | 'completed' | 'missed' | 'cancelled';
    scheduledDate?: string; // ISO datetime
    completedDate?: string;
    doula?: Doula;
    notes?: string;
    durationMinutes?: number;
}

export interface Milestone {
    id: string;
    type: 'trimester' | 'due_date' | 'postpartum_week' | 'custom';
    title: string;
    date: string;
    description?: string;
}

export interface PatientJourney {
    patient: Patient;
    visits: Visit[];
    milestones: Milestone[];
}
