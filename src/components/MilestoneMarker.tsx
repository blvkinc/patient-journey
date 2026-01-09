import React from 'react';
import type { Milestone } from '../types';
import { Star } from 'lucide-react';

export const MilestoneMarker: React.FC<{ milestone: Milestone; isLast?: boolean }> = ({ milestone, isLast }) => {
    return (
        <div className="relative pl-12 pb-8">
            {/* Timeline Line */}
            {!isLast && (
                <div className="absolute left-4 top-6 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />
            )}

            <div className="absolute left-4 top-1.5 -translate-x-1/2 p-1.5 rounded-full bg-indigo-100 border-2 border-indigo-500 z-10 shadow-sm">
                <Star className="w-3 h-3 text-indigo-700 fill-indigo-700" />
            </div>

            <div className="flex items-center gap-3">
                <div className="bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full shadow-sm">
                    <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                        {milestone.title}
                    </span>
                    {milestone.description && (
                        <span className="text-xs text-indigo-500 ml-2 border-l border-indigo-200 pl-2">
                            {milestone.description}
                        </span>
                    )}
                </div>
                <span className="text-xs text-slate-400 font-medium">{milestone.date}</span>
            </div>
        </div>
    );
};
