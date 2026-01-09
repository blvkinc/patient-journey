import { usePatientStore } from '../store/usePatientStore';
import { CircularProgress } from '../components/CircularProgress';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, BookOpen, ShieldQuestion, FileText, Settings as SettingsIcon, User } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

export const DashboardPage: React.FC = () => {
    const { patient, visits } = usePatientStore();

    const completed = visits.filter(v => v.status === 'completed').length;
    const total = visits.filter(v => {
        if (patient.insuranceType === 'standard' && v.type === 'additional_postpartum') return false;
        return true;
    }).length;

    const progress = Math.round((completed / total) * 100) || 0;

    const nextVisit = visits.find(v => v.status === 'scheduled' || v.status === 'available');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Greeting Section */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white shadow-lg">
                        <h1 className="text-2xl font-bold mb-1">Good Morning, {patient.name.split(' ')[0]}</h1>
                        <p className="text-blue-100">
                            {patient.currentWeek > 0 ? `${patient.currentWeek} weeks pregnant` : `${Math.abs(patient.currentWeek)} weeks postpartum`}
                        </p>

                        <div className="mt-6 flex items-center justify-between bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                            <div className="flex items-center gap-4">
                                <div className="text-white">
                                    <CircularProgress percentage={progress} size={48} strokeWidth={4} className="text-white" />
                                </div>
                                <div>
                                    <p className="font-semibold text-lg">{completed}/{total}</p>
                                    <p className="text-xs text-blue-100 uppercase tracking-wider">Visits Done</p>
                                </div>
                            </div>
                            <Link to="/journey" className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-bold shadow-sm hover:bg-blue-50 transition-colors">
                                View Timeline
                            </Link>
                        </div>
                    </div>

                    {/* Next Appointment Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-bold text-slate-900 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-blue-500" />
                                Up Next
                            </h2>
                        </div>
                        {nextVisit ? (
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 w-16 h-16 rounded-xl flex flex-col items-center justify-center text-blue-600 border border-blue-100">
                                    <span className="text-xs font-bold uppercase">{nextVisit && nextVisit.scheduledDate ? format(new Date(nextVisit.scheduledDate), 'MMM') : 'TBD'}</span>
                                    <span className="text-xl font-bold">{nextVisit && nextVisit.scheduledDate ? format(new Date(nextVisit.scheduledDate), 'd') : '--'}</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900">
                                        {nextVisit.type === 'initial' ? 'Initial Consultation' : 'Prenatal Visit'}
                                    </h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {nextVisit.status === 'scheduled' ? 'Scheduled with ' + nextVisit.doula?.name : 'Ready to schedule'}
                                    </p>
                                </div>
                                <Link to="/journey" className="p-2 text-slate-400 hover:text-blue-600">
                                    <ChevronRight className="w-5 h-5" />
                                </Link>
                            </div>
                        ) : (
                            <p className="text-slate-500 text-sm">No upcoming visits.</p>
                        )}
                    </div>
                </div>

                {/* Right Column - News & Quick Links */}
                <div className="space-y-6">
                    {/* News / Latest Updates */}
                    <div>
                        <h2 className="font-bold text-slate-900 mb-3 px-1">Latest for you</h2>
                        <div className="space-y-3">
                            {[
                                { id: '1', title: 'Nutrition Tips for Third Trimester', cat: 'Health', color: 'bg-green-100 text-green-700' },
                                { id: '2', title: 'Understanding Labor Signs', cat: 'Education', color: 'bg-orange-100 text-orange-700' },
                                { id: '3', title: 'Hospital Bag Checklist', cat: 'Planning', color: 'bg-purple-100 text-purple-700' }
                            ].map((item) => (
                                <Link
                                    to={`/article/${item.id}`}
                                    key={item.id}
                                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
                                >
                                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                                        <BookOpen className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", item.color)}>
                                            {item.cat}
                                        </span>
                                        <h4 className="font-medium text-slate-900 mt-1 line-clamp-1">{item.title}</h4>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links Menu - Hidden on Desktop sidebar, but maybe keep as grid? Let's keep for now for quick access */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                        {[
                            { label: 'Profile', icon: User, path: '/profile' },
                            { label: 'Settings', icon: SettingsIcon, path: '/settings' },
                            { label: 'Help & FAQ', icon: ShieldQuestion, path: '/faq' },
                            { label: 'Terms', icon: FileText, path: '/terms' }
                        ].map((link) => (
                            <Link key={link.label} to={link.path} className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                                <link.icon className="w-6 h-6 text-slate-400 mb-2" />
                                <span className="text-sm font-medium text-slate-600">{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};
