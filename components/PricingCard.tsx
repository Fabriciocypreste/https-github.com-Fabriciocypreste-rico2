import React from 'react';
import { PricingPlan } from '../types';

interface PricingCardProps {
    plan: PricingPlan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
    const { name, price, period, availability, features, ctaText, ctaLink, isPopular } = plan;

    return (
        <div className={`ticket-card h-full ${isPopular ? 'popular' : ''}`}>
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

export default PricingCard;