import type { PatientJourney } from "../types";

export const MOCK_DATA: PatientJourney = {
    patient: {
        id: "pt_001",
        name: "Maria Santos",
        dueDate: "2025-03-15",
        insuranceType: "medi-cal",
        carePathway: "labor_delivery",
        currentWeek: 28
    },
    visits: [
        {
            id: "v_001",
            type: "initial",
            visitNumber: 1,
            totalOfType: 1,
            status: "completed",
            completedDate: "2024-10-01T10:00:00Z",
            doula: {
                id: "d_001",
                name: "Angela Rivera",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200", // Placeholder
                languages: ["English", "Spanish"]
            },
            notes: "Discussed birth preferences and created initial care plan.",
            durationMinutes: 60
        },
        {
            id: "v_002",
            type: "prenatal_postpartum",
            visitNumber: 1,
            totalOfType: 8,
            status: "completed",
            completedDate: "2024-10-15T14:00:00Z",
            doula: {
                id: "d_001",
                name: "Angela Rivera",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
                languages: ["English", "Spanish"]
            },
            notes: "Reviewed nutrition and exercise. Patient feeling well.",
            durationMinutes: 45
        },
        {
            id: "v_003",
            type: "prenatal_postpartum",
            visitNumber: 2,
            totalOfType: 8,
            status: "completed",
            completedDate: "2024-11-01T11:00:00Z",
            doula: {
                id: "d_001",
                name: "Angela Rivera",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
                languages: ["English", "Spanish"]
            },
            durationMinutes: 45
        },
        {
            id: "v_004",
            type: "prenatal_postpartum",
            visitNumber: 3,
            totalOfType: 8,
            status: "scheduled",
            scheduledDate: "2025-01-10T10:00:00Z",
            doula: {
                id: "d_001",
                name: "Angela Rivera",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
                languages: ["English", "Spanish"]
            }
        },
        {
            id: "v_005",
            type: "prenatal_postpartum",
            visitNumber: 4,
            totalOfType: 8,
            status: "available"
        },
        {
            id: "v_006",
            type: "prenatal_postpartum",
            visitNumber: 5,
            totalOfType: 8,
            status: "available"
        },
        {
            id: "v_007",
            type: "prenatal_postpartum",
            visitNumber: 6,
            totalOfType: 8,
            status: "available"
        },
        {
            id: "v_008",
            type: "prenatal_postpartum",
            visitNumber: 7,
            totalOfType: 8,
            status: "available"
        },
        {
            id: "v_009",
            type: "prenatal_postpartum",
            visitNumber: 8,
            totalOfType: 8,
            status: "available"
        },
        {
            id: "v_010",
            type: "labor_delivery",
            visitNumber: 1,
            totalOfType: 1,
            status: "available"
        },
        {
            id: "v_011",
            type: "extended_postpartum",
            visitNumber: 1,
            totalOfType: 2,
            status: "available"
        },
        {
            id: "v_012",
            type: "extended_postpartum",
            visitNumber: 2,
            totalOfType: 2,
            status: "available"
        },
        // Medi-Cal specific additional visits
        {
            id: "v_013",
            type: "additional_postpartum",
            visitNumber: 1,
            totalOfType: 9,
            status: "available"
        }
    ],
    milestones: [
        {
            id: "m_001",
            type: "trimester",
            title: "Second Trimester",
            date: "2024-09-15",
            description: "Weeks 14-27"
        },
        {
            id: "m_002",
            type: "trimester",
            title: "Third Trimester",
            date: "2024-12-15",
            description: "Weeks 28-40"
        },
        {
            id: "m_003",
            type: "due_date",
            title: "Due Date",
            date: "2025-03-15"
        },
        {
            id: "m_004",
            type: "postpartum_week",
            title: "6 Weeks Postpartum",
            date: "2025-04-26"
        }
    ]
};
