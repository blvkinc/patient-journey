import React, { useState } from 'react';
import type { Visit } from '../types';
import { cn } from '../lib/utils';
import { Calendar, CheckCircle2, Circle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { usePatientStore } from '../store/usePatientStore';
import { format } from 'date-fns';

interface VisitCardProps {
    visit: Visit;
    isLast?: boolean;
}

export const VisitCard: React.FC<VisitCardProps> = ({ visit, isLast }) => {
    const [expanded, setExpanded] = useState(false);
    const markCompleted = usePatientStore((state) => state.markVisitCompleted);

    const statusColors = {
        completed: 'border-l-green-500 bg-green-50/50',
        scheduled: 'border-l-blue-500 bg-blue-50/50',
        available: 'border-l-slate-300 bg-white',
        missed: 'border-l-red-500 bg-red-50/50',
        cancelled: 'border-l-gray-400 bg-gray-50',
    };

    const statusIcons = {
        completed: <CheckCircle2 className="w-5 h-5 text-green-600" />,
        scheduled: <Calendar className="w-5 h-5 text-blue-600" />,
        available: <Circle className="w-5 h-5 text-slate-400" />,
        missed: <Clock className="w-5 h-5 text-red-500" />, // Or alert icon
        cancelled: <Circle className="w-5 h-5 text-gray-400" />,
    };

    const getTitle = (v: Visit) => {
        switch (v.type) {
            case 'initial': return 'Initial Consultation';
            case 'labor_delivery': return 'Labor & Delivery';
            case 'pregnancy_loss': return 'Pregnancy Loss Support';
            case 'extended_postpartum': return `Extended Postpartum Visit ${v.visitNumber}`;
            case 'additional_postpartum': return `Additional Postpartum Visit ${v.visitNumber}`;
            default: return `Prenatal/Postpartum Visit ${v.visitNumber}`;
        }
    };

    return (
        <div className="relative pl-12 pb-8 group">
            {/* Timeline Line */}
            {!isLast && (
                <div className="absolute left-4 top-6 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 group-last:hidden" />
            )}

            {/* Timeline Dot */}
            <div className={cn(
                "absolute left-4 top-1 -translate-x-1/2 p-1 rounded-full border-2 bg-white z-10",
                visit.status === 'completed' ? "border-green-500" :
                    visit.status === 'scheduled' ? "border-blue-500" : "border-slate-300"
            )}>
                <div className={cn("w-2 h-2 rounded-full",
                    visit.status === 'completed' ? "bg-green-500" :
                        visit.status === 'scheduled' ? "bg-blue-500" : "bg-slate-300"
                )} />
            </div>

            <div
                className={cn(
                    "rounded-lg border shadow-sm transition-all duration-200 overflow-hidden",
                    "hover:shadow-md cursor-pointer border-l-4",
                    statusColors[visit.status]
                )}
                onClick={() => setExpanded(!expanded)}
            >
                <div className="p-4 flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            {statusIcons[visit.status]}
                            <h3 className="font-semibold text-slate-800">{getTitle(visit)}</h3>
                        </div>

                        <div className="text-sm text-slate-500 space-y-1">
                            {visit.scheduledDate && (
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{format(new Date(visit.scheduledDate), 'MMM d, yyyy • h:mm a')}</span>
                                </div>
                            )}
                            {visit.completedDate && (
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Completed {format(new Date(visit.completedDate), 'MMM d, yyyy')}</span>
                                </div>
                            )}
                            {visit.status === 'available' && <span>Available to schedule</span>}
                        </div>
                    </div>

                    <button className="text-slate-400 hover:text-slate-600">
                        {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                </div>

                {/* Expanded Content */}
                {expanded && (
                    <div className="px-4 pb-4 border-t border-slate-100 bg-white/50 pt-3">
                        {visit.doula && (
                            <div className="flex items-center gap-3 mb-3">
                                <img src={visit.doula.photo} alt={visit.doula.name} className="w-10 h-10 rounded-full object-cover border" />
                                <div>
                                    <p className="text-sm font-medium text-slate-900">{visit.doula.name}</p>
                                    <p className="text-xs text-slate-500">Assigned Doula</p>
                                </div>
                            </div>
                        )}

                        {visit.notes && (
                            <p className="text-sm text-slate-600 italic bg-white p-2 rounded border border-slate-100 mb-3">
                                "{visit.notes}"
                            </p>
                        )}

                        {visit.status === 'available' || visit.status === 'scheduled' ? (
                            <div className="flex justify-end pt-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); markCompleted(visit.id); }}
                                    className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                                >
                                    Mark Complete (Demo)
                                </button>
                            </div>
                        ) : null}
                    </div>
                )}
            </div>
        </div>
    );
};
