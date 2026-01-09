import React from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { CircularProgress } from './CircularProgress'; // Placeholder if I don't build it

export const StatusHeader: React.FC = () => {
    const { visits, patient, setInsuranceType } = usePatientStore();

    const completed = visits.filter(v => v.status === 'completed').length;
    // Calculate total relevant visits based on insurance
    const total = visits.filter(v => {
        if (patient.insuranceType === 'standard' && v.type === 'additional_postpartum') return false;
        return true;
    }).length;

    const progress = Math.round((completed / total) * 100) || 0;

    return (
        <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
            <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                    <div className="flex items-center gap-4">
                        <CircularProgress percentage={progress} size={64} strokeWidth={6} />
                        <div>
                            <h1 className="text-xl font-bold text-slate-900">Hi, {patient.name}</h1>
                            <p className="text-sm text-slate-500">
                                {completed} of {total} visits completed • {patient.currentWeek > 0 ? `${patient.currentWeek} weeks pregnant` : `${Math.abs(patient.currentWeek)} weeks postpartum`}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-lg border border-slate-200">
                        <span className="text-sm font-medium text-slate-600 pl-2">Plan:</span>
                        <div className="flex bg-white rounded-md shadow-sm p-1">
                            <button
                                onClick={() => setInsuranceType('standard')}
                                className={`px-3 py-1.5 text-xs font-semibold rounded ${patient.insuranceType === 'standard' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                Standard
                            </button>
                            <button
                                onClick={() => setInsuranceType('medi-cal')}
                                className={`px-3 py-1.5 text-xs font-semibold rounded ${patient.insuranceType === 'medi-cal' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                Medi-Cal
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
