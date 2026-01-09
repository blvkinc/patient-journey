import React from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { LogOut, ChevronRight, Settings, HelpCircle, FileText, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MenuPage: React.FC = () => {
    const logout = usePatientStore(state => state.logout);

    const items = [
        { icon: Settings, label: 'Settings', desc: 'Notifications, Privacy', path: '/settings' },
        { icon: Bell, label: 'Notifications', desc: 'Manage alerts', path: '/notifications' },
        { icon: HelpCircle, label: 'Help & FAQ', desc: 'Get support', path: '/faq' },
        { icon: FileText, label: 'Terms of Service', desc: 'Legal information', path: '/terms' },
    ];

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Menu</h1>

            <div className="space-y-3">
                {items.map((item) => (
                    <Link key={item.label} to={item.path} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm cursor-pointer hover:bg-slate-50">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-500">
                                <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-medium text-slate-900">{item.label}</h3>
                                <p className="text-xs text-slate-500">{item.desc}</p>
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300" />
                    </Link>
                ))}
            </div>

            <button
                onClick={() => logout()}
                className="mt-8 w-full py-4 flex items-center justify-center gap-2 text-red-600 font-medium bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
            >
                <LogOut className="w-5 h-5" />
                Sign Out
            </button>

            <p className="text-center text-xs text-slate-400 mt-8">
                Version 1.0.0 (Prototype)
            </p>
        </div>
    );
};
