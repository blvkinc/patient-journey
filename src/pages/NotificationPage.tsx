import React from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { Bell, Check, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';

export const NotificationPage: React.FC = () => {
    const { notifications, markNotificationRead, clearNotifications } = usePatientStore();

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
                {notifications.length > 0 && (
                    <button onClick={clearNotifications} className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1">
                        <Trash2 className="w-4 h-4" /> Clear All
                    </button>
                )}
            </div>

            <div className="space-y-3">
                {notifications.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                        <Bell className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p>No notifications yet.</p>
                    </div>
                ) : (
                    notifications.map((n) => (
                        <div
                            key={n.id}
                            onClick={() => markNotificationRead(n.id)}
                            className={cn(
                                "p-4 rounded-xl border transition-all cursor-pointer",
                                n.read ? "bg-white border-slate-100" : "bg-blue-50 border-blue-100 shadow-sm"
                            )}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className={cn("font-semibold text-sm", n.read ? "text-slate-700" : "text-blue-900")}>
                                        {n.title}
                                    </h3>
                                    <p className={cn("text-xs mt-1", n.read ? "text-slate-500" : "text-blue-700")}>
                                        {n.message}
                                    </p>
                                    <p className="text-[10px] text-slate-400 mt-2">
                                        {formatDistanceToNow(new Date(n.date))} ago
                                    </p>
                                </div>
                                {!n.read && <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5" />}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
