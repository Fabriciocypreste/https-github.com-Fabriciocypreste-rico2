import React from 'react';
import { PricingPlan } from '../types';

interface PricingCardAiventProps {
    plan: PricingPlan;
}

const PricingCardAivent: React.FC<PricingCardAiventProps> = ({ plan }) => {
    const { name, price, period, availability, features, ctaText, ctaLink } = plan;

    return (
        <div className="ticket-card">
            <h3 className="title">{name}</h3>
            <div>
                <span className="price">R${price}</span>
                <span className="period">{period}</span>
            </div>
            <span className="availability">{availability}</span>
            
            <ul className="features">
                {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
            </ul>

            <a href={ctaLink} className="btn-buy mt-auto">
                {ctaText}
            </a>
        </div>
    );
};

export default PricingCardAivent;