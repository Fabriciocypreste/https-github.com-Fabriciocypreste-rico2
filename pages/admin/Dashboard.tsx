import React, { useState, useEffect } from 'react';
import { getBanners, getTools, getTestimonials, getPricingPlans, getFaqs } from '../../services/firebaseService';

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState<{ [key: string]: number }>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const [banners, tools, testimonials, pricing_plans, faqs] = await Promise.all([
                    getBanners(),
                    getTools(),
                    getTestimonials(),
                    getPricingPlans(),
                    getFaqs()
                ]);

                setStats({
                    banners: banners.length,
                    tools: tools.length,
                    testimonials: testimonials.length,
                    pricing_plans: pricing_plans.length,
                    faqs: faqs.length
                });
            } catch (error) {
                console.error("Failed to fetch dashboard stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { key: 'tools', label: 'Ferramentas', icon: 'fa-tools', color: 'bg-blue-500' },
        { key: 'banners', label: 'Banners', icon: 'fa-images', color: 'bg-green-500' },
        { key: 'testimonials', label: 'Depoimentos', icon: 'fa-comment-dots', color: 'bg-yellow-500' },
        { key: 'pricing_plans', label: 'Planos de Preços', icon: 'fa-dollar-sign', color: 'bg-purple-500' },
        { key: 'faqs', label: 'FAQs', icon: 'fa-question-circle', color: 'bg-red-500' },
    ];

    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
            {loading ? (
                <p>A carregar estatísticas...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {statCards.map(card => (
                        <div key={card.key} className={`p-6 rounded-lg shadow-lg text-white ${card.color}`}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-4xl font-bold">{stats[card.key] ?? 0}</p>
                                    <p className="text-lg">{card.label}</p>
                                </div>
                                <i className={`fas ${card.icon} text-4xl opacity-50`}></i>
                            </div>
                        </div>
                    ))}
                </div>
            )}
             <div className="mt-12 bg-slate-800 p-8 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Bem-vindo ao CMS da Publixy!</h2>
                <p className="text-slate-400">
                    Utilize o menu à esquerda para navegar e gerir o conteúdo dinâmico do site.
                    Pode adicionar, editar e remover itens em cada seção. As suas alterações serão refletidas
                    imediatamente no site público.
                </p>
            </div>
        </div>
    );
};

export default Dashboard;