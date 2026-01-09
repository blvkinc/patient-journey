
import React, { useState } from 'react';
import { usePatientStore } from '../store/usePatientStore';
import { Mail, Phone, Shield, Edit2, Save, LogOut } from 'lucide-react';

export const ProfilePage: React.FC = () => {
    const { patient, updatePatient, logout } = usePatientStore();
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: patient.name,
        email: 'maria.santos@example.com', // Mock email as it's not in store yet
        phone: '+1 (555) 123-4567', // Mock phone
    });

    const handleSave = () => {
        updatePatient({ name: formData.name });
        setIsEditing(false);
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
                <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                    {isEditing ? <><Save className="w-4 h-4" /> Save</> : <><Edit2 className="w-4 h-4" /> Edit</>}
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="bg-blue-50 p-6 flex flex-col items-center">
                    <div className="w-24 h-24 bg-blue-200 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mb-3 border-4 border-white shadow-sm">
                        {patient.name.charAt(0)}
                    </div>
                    {isEditing ? (
                        <input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="text-center font-bold text-slate-900 bg-white border border-blue-300 rounded px-2 py-1"
                        />
                    ) : (
                        <h2 className="text-xl font-bold text-slate-900">{patient.name}</h2>
                    )}
                    <p className="text-slate-500 mt-1">Patient ID: {patient.id}</p>
                </div>

                <div className="p-6 space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                            <Mail className="w-5 h-5 text-slate-400" />
                            <div className="flex-1">
                                <p className="text-xs text-slate-500">Email</p>
                                {isEditing ? (
                                    <input
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded px-2 py-1 mt-1"
                                    />
                                ) : (
                                    <p className="text-sm font-medium text-slate-900">{formData.email}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                            <Phone className="w-5 h-5 text-slate-400" />
                            <div className="flex-1">
                                <p className="text-xs text-slate-500">Phone</p>
                                {isEditing ? (
                                    <input
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded px-2 py-1 mt-1"
                                    />
                                ) : (
                                    <p className="text-sm font-medium text-slate-900">{formData.phone}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                            <Shield className="w-5 h-5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-500">Insurance Plan</p>
                                <p className="text-sm font-medium text-slate-900 capitalize">{patient.insuranceType.replace('-', ' ')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button
                onClick={() => logout()}
                className="mt-6 w-full py-3 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
            >
                <LogOut className="w-5 h-5" /> Sign Out
            </button>

            <button className="mt-4 w-full py-3 border border-red-200 text-red-600 font-medium rounded-xl hover:bg-red-50 transition-colors">
                Delete Account
            </button>
        </div>
    );
};

