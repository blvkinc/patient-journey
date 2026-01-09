import React, { useMemo } from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { VisitCard } from './VisitCard';
import { MilestoneMarker } from './MilestoneMarker';
import { compareAsc, parseISO } from 'date-fns';

export const TimelineContainer: React.FC = () => {
    const { visits, milestones, patient } = usePatientStore();

    const timelineItems = useMemo(() => {
        // 1. Filter visits based on insurance
        // If standard, only show standard visits. If medi-cal, show all.
        // Actually, 'additional_postpartum' is the type for extra visits.
        const relevantVisits = visits.filter(v => {
            if (patient.insuranceType === 'standard' && v.type === 'additional_postpartum') return false;
            return true;
        });

        // 2. Combine and sort
        const items = [
            ...relevantVisits.map(v => ({ type: 'visit', date: v.completedDate || v.scheduledDate, data: v })),
            ...milestones.map(m => ({ type: 'milestone', date: m.date, data: m }))
        ];

        // Sort by date. Items without date go to the end.
        return items.sort((a, b) => {
            if (!a.date && !b.date) return 0;
            if (!a.date) return 1;
            if (!b.date) return -1;
            return compareAsc(parseISO(a.date), parseISO(b.date));
        });
    }, [visits, milestones, patient.insuranceType]);

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-xl min-h-[600px]">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Your Care Journey</h2>
                <p className="text-slate-500">Timeline of your visits and important milestones</p>
            </div>

            <div className="relative">
                {timelineItems.map((item, index) => (
                    <React.Fragment key={index}>
                        {item.type === 'visit' ? (
                            // @ts-ignore
                            <VisitCard visit={item.data} isLast={index === timelineItems.length - 1} />
                        ) : (
                            // @ts-ignore
                            <MilestoneMarker milestone={item.data} isLast={index === timelineItems.length - 1} />
                        )}
                    </React.Fragment>
                ))}

                {timelineItems.length === 0 && (
                    <div className="text-center py-10 text-slate-400">
                        No journey items found.
                    </div>
                )}
            </div>
        </div>
    );
};
