import React from 'react';
import { FileText } from 'lucide-react';

export const TermsPage: React.FC = () => {
    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <FileText className="w-7 h-7 text-slate-600" />
                Terms of Service
            </h1>

            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4 text-sm text-slate-600">
                <p><strong>Last Updated: January 2026</strong></p>
                <p>Welcome to Patient Journey. By using our application, you agree to these terms.</p>

                <h3 className="font-bold text-slate-900 text-base mt-4">1. Medical Disclaimer</h3>
                <p>This application is for informational and coordination purposes only. It does not provide medical advice. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>

                <h3 className="font-bold text-slate-900 text-base mt-4">2. Privacy</h3>
                <p>We take your privacy seriously. Your health data is encrypted and handled in compliance with HIPAA regulations.</p>

                <h3 className="font-bold text-slate-900 text-base mt-4">3. Account Security</h3>
                <p>You are responsible for maintaining the confidentiality of your account credentials.</p>
            </div>
        </div>
    );
};
