import React from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { Bell, Moon, Smartphone, ChevronRight, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export const SettingsPage: React.FC = () => {
    const { settings, toggleSetting } = usePatientStore();

    const sections = [
        {
            title: 'Notifications',
            items: [
                {
                    id: 'emailNotifications',
                    icon: Bell,
                    label: 'Email Notifications',
                    desc: 'Receive updates via email',
                    type: 'toggle',
                    value: settings.emailNotifications,
                    action: () => toggleSetting('emailNotifications')
                },
                {
                    id: 'pushNotifications',
                    icon: Smartphone,
                    label: 'Push Notifications',
                    desc: 'Receive updates on your device',
                    type: 'toggle',
                    value: settings.pushNotifications,
                    action: () => toggleSetting('pushNotifications')
                },
            ]
        },
        {
            title: 'Appearance',
            items: [
                {
                    id: 'darkMode',
                    icon: Moon,
                    label: 'Dark Mode',
                    desc: 'Easier on the eyes at night',
                    type: 'toggle',
                    value: settings.darkMode,
                    action: () => toggleSetting('darkMode')
                },
            ]
        },
        {
            title: 'Accessibility',
            items: [
                {
                    id: 'highContrast',
                    icon: Moon,
                    label: 'High Contrast',
                    desc: 'Increase contrast for better visibility',
                    type: 'toggle',
                    value: settings.highContrast,
                    action: () => toggleSetting('highContrast')
                },
                {
                    id: 'largeText',
                    icon: SettingsIcon,
                    label: 'Large Text',
                    desc: 'Increase font size',
                    type: 'toggle',
                    value: settings.largeText,
                    action: () => toggleSetting('largeText')
                },
            ]
        },
        {
            title: 'Account',
            items: [
                { icon: ChevronRight, label: 'Change Password', desc: '', type: 'link' },
                { icon: ChevronRight, label: 'Privacy Settings', desc: '', type: 'link' },
            ]
        }
    ] as const;

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Settings</h1>

            <div className="space-y-8">
                {sections.map((section, idx) => (
                    <div key={idx}>
                        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">{section.title}</h2>
                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                            {section.items.map((item, i) => (
                                <div
                                    key={i}
                                    className="p-4 flex items-center justify-between border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="text-slate-400">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">{item.label}</p>
                                            {item.desc && <p className="text-xs text-slate-500">{item.desc}</p>}
                                        </div>
                                    </div>

                                    {item.type === 'toggle' ? (
                                        <button
                                            onClick={item.action}
                                            className={cn(
                                                "w-11 h-6 rounded-full transition-colors relative",
                                                item.value ? "bg-blue-600" : "bg-slate-200"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-4 h-4 rounded-full bg-white shadow absolute top-1 transition-all",
                                                item.value ? "left-6" : "left-1"
                                            )} />
                                        </button>
                                    ) : (
                                        <ChevronRight className="w-5 h-5 text-slate-300" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
