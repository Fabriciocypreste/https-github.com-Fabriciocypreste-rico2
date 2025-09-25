import React from 'react';
// FIX: Changed import to a relative path.
import { PricingPlan } from '../types';

interface PricingCardProps {
    plan: PricingPlan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
    const { name, description, price, period, features, isPopular, ctaLink } = plan;

    const cardBaseClasses = "w-full h-full flex flex-col rounded-3xl p-8 text-white transition-all duration-300 relative";
    const normalCardClasses = "bg-[#110D2D] border border-slate-700";
    const popularCardClasses = "bg-gradient-to-br from-slate-900 to-indigo-950 border-2 border-purple-500 shadow-2xl shadow-purple-500/20";

    return (
        <div className={`${cardBaseClasses} ${isPopular ? popularCardClasses : normalCardClasses}`}>
             {isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Mais Popular</div>
            )}
            
            <h3 className="text-2xl font-bold text-white">{name}</h3>
            <p className="text-sm text-slate-400 mt-2 h-10">{description}</p>
            
            <div className="my-8">
                <span className="text-5xl font-extrabold text-white">R${price}</span>
                <span className="text-base font-medium text-slate-400">{period}</span>
            </div>
            
            <a href={ctaLink} className="group mt-auto flex items-center justify-between w-full font-semibold p-1 rounded-full transition-all duration-300 bg-slate-800 ring-1 ring-slate-700 hover:ring-purple-500">
                <span className="pl-6 text-sm">Ver Detalhes</span>
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white transform group-hover:scale-110 transition-transform">
                    <i className="fas fa-arrow-right text-sm"></i>
                </div>
            </a>

            <ul className="space-y-3 text-left text-sm flex-grow mt-8 text-slate-300">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                        <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5 ring-1 ring-purple-500/30">
                            <i className="fas fa-check text-xs text-purple-400"></i>
                        </div>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PricingCard;