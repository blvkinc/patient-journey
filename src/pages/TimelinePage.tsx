import React from 'react';
import { StatusHeader } from '../components/StatusHeader';
import { TimelineContainer } from '../components/TimelineContainer';
// import { usePatientStore } from '../store/usePatientStore';

export const TimelinePage: React.FC = () => {
    // const logout = usePatientStore(state => state.logout);

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
            <StatusHeader />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Your Journey</h1>
                        <p className="text-slate-500">Track your progress and upcoming visits</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Timeline Column */}
                    <div className="lg:col-span-2">
                        <TimelineContainer />
                    </div>

                    {/* Sidebar / Info Column */}
                    <div className="space-y-6">
                        {/* Add-on Services Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-4">Additional Services</h3>
                            <p className="text-sm text-slate-500 mb-4">Enhance your care journey with these optional services.</p>

                            <ul className="space-y-3">
                                {['Acupuncture', 'Chiropractic Care', 'Overnight Doula', 'Massage Therapy', 'Pelvic Floor Therapy'].map((service) => (
                                    <li key={service} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
                                        <span className="text-sm font-medium text-slate-700">{service}</span>
                                        <span className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity font-semibold">View</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support Card */}
                        <div className="bg-blue-600 p-6 rounded-2xl shadow-lg text-white">
                            <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                            <p className="text-blue-100 text-sm mb-4">Your care team is just a message away.</p>
                            <button className="w-full py-2 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-sm">
                                Contact Support
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
