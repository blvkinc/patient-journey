import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatientStore } from '../store/usePatientStore';
import { HeartPulse, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

const STEPS = [
    { id: 1, title: 'Welcome' },
    { id: 2, title: 'My Journey' },
    { id: 3, title: 'Coverage' }
];

export const OnboardingPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();
    const setInsuranceType = usePatientStore(state => state.setInsuranceType);

    // Form State
    const [dueDate, setDueDate] = useState('');
    const [weeks, setWeeks] = useState('');
    const [selectedInsurance, setSelectedInsurance] = useState<'standard' | 'medi-cal'>('standard');

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            // Complete onboarding
            setInsuranceType(selectedInsurance);
            navigate('/');
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
            {/* Width constraint */}
            <div className="w-full max-w-md space-y-8">

                {/* Logo & Header */}
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                        <HeartPulse className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-slate-900">
                        {step === 1 ? "Welcome to your Journey" : step === 2 ? "Tell us about your pregnancy" : "Select your coverage"}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Step {step} of 3
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                    <div className="absolute left-0 top-1/2 -mt-px w-full h-0.5 bg-slate-200" />
                    <ul className="relative flex justify-between w-full">
                        {STEPS.map((s) => (
                            <li key={s.id}>
                                <div
                                    className={cn(
                                        "relative flex items-center justify-center w-8 h-8 rounded-full border-2 bg-white transition-colors duration-200",
                                        step > s.id ? "bg-blue-600 border-blue-600" :
                                            step === s.id ? "border-blue-600 text-blue-600" : "border-slate-300 text-slate-300"
                                    )}
                                >
                                    {step > s.id ? <Check className="w-5 h-5 text-white" /> : <span>{s.id}</span>}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Form Content */}
                <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10 min-h-[300px] flex flex-col justify-between">

                    {/* Step 1: Welcome */}
                    {step === 1 && (
                        <div className="space-y-6 text-center">
                            <div className="w-full h-32 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                                <HeartPulse className="w-16 h-16 text-blue-300" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900">Let's personalize your experience</h3>
                            <p className="text-slate-500">
                                We'll create a custom timeline for your care journey, helping you track visits, milestones, and connect with your doula.
                            </p>
                        </div>
                    )}

                    {/* Step 2: Journey Details */}
                    {step === 2 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Estimated Due Date</label>
                                <input
                                    type="date"
                                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Current Week (Optional)</label>
                                <input
                                    type="number"
                                    placeholder="e.g. 24"
                                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={weeks}
                                    onChange={(e) => setWeeks(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Insurance */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <p className="text-sm text-slate-500 mb-4">Your insurance plan determines the number of support visits available to you.</p>

                            <div
                                onClick={() => setSelectedInsurance('standard')}
                                className={cn(
                                    "p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-slate-50",
                                    selectedInsurance === 'standard' ? "border-blue-600 bg-blue-50" : "border-slate-200"
                                )}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-slate-900">Standard Coverage</span>
                                    {selectedInsurance === 'standard' && <Check className="w-5 h-5 text-blue-600" />}
                                </div>
                                <p className="text-xs text-slate-500 mt-1">Includes 8 prenatal/postpartum visits + 1 initial visit.</p>
                            </div>

                            <div
                                onClick={() => setSelectedInsurance('medi-cal')}
                                className={cn(
                                    "p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-slate-50",
                                    selectedInsurance === 'medi-cal' ? "border-blue-600 bg-blue-50" : "border-slate-200"
                                )}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-slate-900">Medi-Cal Enhanced</span>
                                    {selectedInsurance === 'medi-cal' && <Check className="w-5 h-5 text-blue-600" />}
                                </div>
                                <p className="text-xs text-slate-500 mt-1">Includes 9 additional postpartum visits for extended support.</p>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="mt-8 flex justify-between">
                        <button
                            onClick={handleBack}
                            disabled={step === 1}
                            className={cn(
                                "flex items-center px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 bg-white hover:bg-slate-50",
                                step === 1 && "opacity-50 cursor-not-allowed"
                            )}
                        >
                            <ChevronLeft className="w-4 h-4 mr-1" /> Back
                        </button>
                        <button
                            onClick={handleNext}
                            className="flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            {step === 3 ? "Complete" : "Next"} <ChevronRight className="w-4 h-4 ml-1" />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};
