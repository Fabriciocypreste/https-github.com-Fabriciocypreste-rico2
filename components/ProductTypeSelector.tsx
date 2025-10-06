import React from 'react';
import { productTypes } from '../constants';

interface ProductTypeSelectorProps {
    onSelect: (productTypeId: string) => void;
}

const ProductTypeSelector: React.FC<ProductTypeSelectorProps> = ({ onSelect }) => {
    return (
        <div className="bg-slate-900/50 p-8 rounded-2xl shadow-xl border border-white/10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-center text-white mb-2">O que você quer criar?</h2>
            <p className="text-center text-slate-400 mb-8">Selecione o tipo de produto para começar.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {productTypes.map(pt => (
                    <div
                        key={pt.id}
                        onClick={() => onSelect(pt.id)}
                        className="content-card p-6 flex flex-col items-center justify-center text-center cursor-pointer group h-40"
                    >
                        <i className={`fas ${pt.icon} text-4xl text-purple-400 mb-3 transition-transform group-hover:scale-110 icon-interactive`}></i>
                        <h3 className="font-bold text-base text-white transition-colors group-hover:text-purple-300">{pt.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductTypeSelector;
