import React from 'react';

interface Step {
    icon: string; // Font Awesome class
    title: string;
    description: string;
}

interface HowToUseProps {
    title?: string;
    steps: Step[];
}

const HowToUse: React.FC<HowToUseProps> = ({ title = "Como Usar", steps }) => {
    return (
        <section className="mb-12 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
                {title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center group">
                        <div className="flex items-center justify-center w-24 h-24 mb-4 rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-900 shadow-inner border border-gray-200 dark:border-slate-700">
                            <i className={`fas ${step.icon} text-4xl text-purple-600 dark:text-purple-400 icon-interactive`}></i>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{step.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowToUse;