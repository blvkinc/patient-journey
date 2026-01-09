import React from 'react';
import { HelpCircle } from 'lucide-react';

export const FAQPage: React.FC = () => {
    const faqs = [
        {
            question: "How do I schedule a visit?",
            answer: "You can schedule a visit by tapping on any 'Available' card in your timeline. This will connect you with our scheduling coordinator."
        },
        {
            question: "Does Medi-Cal cover all visits?",
            answer: "Yes, Medi-Cal Enhanced coverage includes all standard prenatal visits plus up to 9 additional postpartum support visits."
        },
        {
            question: "How do I contact my Doula?",
            answer: "Once a Doula is assigned to you, their contact details will appear on the specific visit card and in the timeline details."
        },
        {
            question: "Can I change my insurance plan later?",
            answer: "You can update your insurance details in your profile or by contacting support. Changes may affect your available visit count."
        }
    ];

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <HelpCircle className="w-7 h-7 text-blue-600" />
                Help & FAQ
            </h1>

            <div className="space-y-4">
                {faqs.map((faq, i) => (
                    <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-2">{faq.question}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-blue-50 p-6 rounded-xl text-center">
                <p className="text-blue-800 font-medium mb-2">Still have questions?</p>
                <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg shadow hover:bg-blue-700 transition-colors">
                    Contact Support
                </button>
            </div>
        </div>
    );
};
