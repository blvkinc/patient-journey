import React from 'react';
import { Outlet, NavLink, useLocation, useNavigate, Link } from 'react-router-dom';
import { Home, Map, User, Menu, Bell, ChevronLeft, LogOut, Settings as SettingsIcon, ShieldQuestion } from 'lucide-react';
import { cn } from '../lib/utils';
import { usePatientStore } from '../store/usePatientStore';
import { motion, AnimatePresence } from 'framer-motion';

export const AppLayout: React.FC = () => {
    const { patient, notifications, logout } = usePatientStore();
    const location = useLocation();
    const navigate = useNavigate();

    // Safety check for notifications array
    const unreadCount = notifications?.filter(n => !n.read).length || 0;

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/journey', icon: Map, label: 'Journey' },
        { path: '/profile', icon: User, label: 'Profile' },
        // Menu item is for mobile "More", desktop has sidebar
    ];

    const desktopNavItems = [
        ...navItems,
        { path: '/settings', icon: SettingsIcon, label: 'Settings' },
        { path: '/faq', icon: ShieldQuestion, label: 'Help & FAQ' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 flex-col bg-white border-r border-slate-200">
                <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-100">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">P</span>
                    </div>
                    <span className="font-bold text-slate-900 text-lg">Patient Journey</span>
                </div>

                <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                    {desktopNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                                isActive
                                    ? "bg-blue-50 text-blue-700 shadow-sm"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={() => logout()}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>

                    <div className="mt-4 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold shrink-0">
                            {patient.name.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-slate-900 truncate">{patient.name}</p>
                            <p className="text-xs text-slate-500 truncate">Patient ID: {patient.id}</p>
                        </div>
                    </div>
                </div>
            </aside>


            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">

                {/* Header (Mobile & Desktop Context) */}
                <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shrink-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                        {/* Mobile: Logo / Desktop: Context Title or Breadcrumb */}
                        <div className="flex items-center gap-4">
                            {/* Mobile Logo */}
                            <div className="md:hidden flex items-center gap-2">
                                <Link to="/" className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">P</span>
                                    </div>
                                    <span className="font-bold text-slate-900">Patient Journey</span>
                                </Link>
                            </div>

                            {/* Desktop Back Button (only if not on home) */}
                            {location.pathname !== '/' && (
                                <button
                                    onClick={() => navigate(-1)}
                                    className="hidden md:flex items-center justify-center w-8 h-8 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <Link to="/notifications" className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                                <Bell className="w-6 h-6" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                                )}
                            </Link>

                            {/* Mobile Profile Link (Desktop has profile in sidebar) */}
                            <Link to="/profile" className="md:hidden flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold shadow-sm">
                                    {patient.name.charAt(0)}
                                </div>
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden p-0 bg-slate-50">
                    <div className="min-h-full pb-20 md:pb-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0, y: 10 }} // Changed to Y axis for better desktop feel
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="h-full"
                            >
                                <Outlet />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>

                {/* Mobile Bottom Navigation */}
                <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40">
                    <div className="flex justify-around items-center h-16 pb-safe">
                        {[
                            ...navItems,
                            { path: '/menu', icon: Menu, label: 'More' }
                        ].map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={cn(
                                        "flex flex-col items-center justify-center w-full h-full space-y-1",
                                        isActive ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                                    )}
                                >
                                    <Icon className={cn("w-6 h-6", isActive && "fill-current/10")} />
                                    <span className="text-[10px] font-medium">{item.label}</span>
                                </NavLink>
                            );
                        })}
                    </div>
                </nav>
            </div>
        </div>
    );
};
