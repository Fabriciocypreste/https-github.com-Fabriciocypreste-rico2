import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const billingData = [
    { name: 'Jan', Faturamento: 4000 }, { name: 'Fev', Faturamento: 3000 },
    { name: 'Mar', Faturamento: 5000 }, { name: 'Abr', Faturamento: 4500 },
    { name: 'Mai', Faturamento: 6000 }, { name: 'Jun', Faturamento: 5500 },
];

const toolUsageData = [
    { name: 'Anúncios Meta', usage: 450 }, { name: 'Gerador Vídeo', usage: 380 },
    { name: 'Landing Page', usage: 320 }, { name: 'Logo', usage: 280 },
    { name: 'Posts Sociais', usage: 250 },
];

const peakHoursData = [
    { hour: '00:00', users: 15 }, { hour: '03:00', users: 25 },
    { hour: '06:00', users: 50 }, { hour: '09:00', users: 120 },
    { hour: '12:00', users: 180 }, { hour: '15:00', users: 250 },
    { hour: '18:00', users: 210 }, { hour: '21:00', users: 150 },
];

const StatCard: React.FC<{ title: string; value: string; icon: string; color: string; }> = ({ title, value, icon, color }) => (
    <div className="bg-[var(--bg-secondary)] p-6 rounded-xl shadow-md border border-[var(--border-primary)] flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
            <i className={`fas ${icon} text-white text-xl`}></i>
        </div>
        <div>
            <p className="text-sm text-[var(--text-secondary)]">{title}</p>
            <p className="text-2xl font-bold text-[var(--text-headings)]">{value}</p>
        </div>
    </div>
);

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-[var(--bg-secondary)] p-6 rounded-xl shadow-md border border-[var(--border-primary)]">
        <h3 className="text-lg font-bold text-[var(--text-headings)] mb-4">{title}</h3>
        <div className="h-72 w-full">
            {children}
        </div>
    </div>
);

const Dashboard: React.FC = () => {
    const COLORS = ['#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#3B82F6'];

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-[var(--text-headings)]">Dashboard</h2>
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Faturamento Mensal" value="R$ 6.000,00" icon="fa-dollar-sign" color="bg-green-500" />
                <StatCard title="Novos Utilizadores (Mês)" value="1,250" icon="fa-users" color="bg-blue-500" />
                <StatCard title="Visitantes Online" value="180" icon="fa-eye" color="bg-purple-500" />
                <StatCard title="Afiliados Ativos" value="75" icon="fa-handshake" color="bg-orange-500" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Faturamento (Últimos 6 meses)">
                    <ResponsiveContainer>
                        <BarChart data={billingData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }} />
                            <Bar dataKey="Faturamento" fill="#8b5cf6" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Ranking de Ferramentas Mais Usadas">
                     <ResponsiveContainer>
                        <BarChart data={toolUsageData} layout="vertical">
                             <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
                            <XAxis type="number" stroke="var(--text-secondary)" />
                            <YAxis type="category" dataKey="name" width={100} stroke="var(--text-secondary)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }} />
                            <Bar dataKey="usage" fill="#c026d3" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                 <ChartCard title="Horários de Pico (Utilizadores Ativos)">
                    <ResponsiveContainer>
                        <LineChart data={peakHoursData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
                            <XAxis dataKey="hour" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }} />
                            <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
                 <ChartCard title="Uso das Ferramentas do Estúdio">
                    <ResponsiveContainer>
                        <BarChart data={toolUsageData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} interval={0} angle={-30} textAnchor="end" height={50}/>
                            <YAxis stroke="var(--text-secondary)" fontSize={12} />
                            <Tooltip
                                cursor={{fill: 'rgba(139, 92, 246, 0.1)'}}
                                contentStyle={{ 
                                    backgroundColor: 'var(--bg-secondary)', 
                                    border: '1px solid var(--border-primary)',
                                    borderRadius: '0.5rem'
                                }} 
                            />
                            <Bar dataKey="usage" name="Utilizações" radius={[4, 4, 0, 0]}>
                                {toolUsageData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </div>
    );
};

export default Dashboard;