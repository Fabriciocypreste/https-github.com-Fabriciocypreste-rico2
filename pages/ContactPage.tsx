import React, { useState } from 'react';

const ContactInfoCard: React.FC<{ icon: string; title: string; text: string }> = ({ icon, title, text }) => (
    <div className="flex items-start space-x-4 group">
        <div className="flex-shrink-0 bg-purple-100 dark:bg-purple-900/50 p-4 rounded-full">
            <i className={`fas ${icon} text-xl text-purple-600 dark:text-purple-400 icon-interactive`}></i>
        </div>
        <div>
            <h3 className="text-lg font-semibold text-[var(--text-headings)]">{title}</h3>
            <p className="text-[var(--text-secondary)]">{text}</p>
        </div>
    </div>
);

// New component for address cards
const AddressCard: React.FC<{ flag: string; country: string; addressLines: string[] }> = ({ flag, country, addressLines }) => (
    <div className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-6 rounded-xl border border-white/10 h-full transition-all hover:border-purple-500/50 hover:bg-white/10">
        <h3 className="font-bold text-lg text-white mb-2">{flag} {country}</h3>
        <address className="text-slate-400 text-sm not-italic whitespace-pre-line">
            {addressLines.join('\n')}
        </address>
    </div>
);


type FormData = {
    name: string;
    email: string;
    message: string;
};

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const validateField = (name: keyof FormData, value: string): string => {
        if (!value.trim()) {
            return 'Este campo é obrigatório.';
        }
        if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return 'Por favor, insira um e-mail válido.';
        }
        return '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target as { name: keyof FormData; value: string };
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target as { name: keyof FormData; value: string };
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error || undefined }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const newErrors: Partial<Record<keyof FormData, string>> = {};
        const formIsValid = (Object.keys(formData) as Array<keyof FormData>).every(key => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key] = error;
            }
            return !error;
        });

        if (!formIsValid) {
            setErrors(newErrors);
            return;
        }
        
        setFormStatus('submitting');
        setTimeout(() => {
            setFormStatus('success');
        }, 1500);
    };
    
    const offices = [
        { flag: "🇺🇸", country: "Estados Unidos", lines: ["Publixy – USA Office", "2450 Sunset Blvd, Suite 900", "Los Angeles, CA 90026"] },
        { flag: "🇧🇷", country: "Brasil", lines: ["Publixy – Escritório Brasil", "Av. Atlântica, 1500 – 12º andar", "Copacabana, Rio de Janeiro – RJ, 22021-001"] },
        { flag: "🇬🇧", country: "Londres (Reino Unido)", lines: ["Publixy – London Office", "73 Camden High Street, 4th Floor", "London NW1 7JL"] },
        { flag: "🇵🇹", country: "Portugal", lines: ["Publixy – Portugal", "Rua das Flores, 85 – 3º Andar", "1200-194 Lisboa"] },
        { flag: "🇮🇪", country: "Irlanda", lines: ["Publixy – Ireland Office", "22 St. Stephen’s Green, Unit 5", "Dublin, D02 F889"] },
        { flag: "🇳🇱", country: "Holanda (Países Baixos)", lines: ["Publixy – Netherlands", "Keizersgracht 174, 2e verdieping", "1016 DW Amsterdam"] },
        { flag: "🇲🇽", country: "México", lines: ["Publixy – México", "Av. Paseo de la Reforma 350, Piso 14", "Colonia Juárez, Ciudad de México, C.P. 06600"] },
        { flag: "🇨🇱", country: "Chile", lines: ["Publixy – Chile", "Avenida Providencia 1628, Oficina 702", "Providencia, Santiago, 7500000"] },
        { flag: "🇺🇾", country: "Uruguai", lines: ["Publixy – Uruguai", "Rambla República del Perú 1420, Piso 8", "Montevideo, 11300"] },
        { flag: "🇸🇪", country: "Suécia", lines: ["Publixy – Sweden Office", "Sveavägen 108, 5:e våningen", "113 50 Stockholm"] }
    ];

    return (
        <div className="space-y-16">
            <section className="text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--text-headings)]">Entre em Contato</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-[var(--text-secondary)]">
                    Tem alguma dúvida, sugestão ou precisa de ajuda? A nossa equipa está pronta para o atender.
                </p>
            </section>
            
            <section className="max-w-5xl mx-auto">
                <div className="bg-white/75 dark:bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/80 dark:border-slate-700 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Left Side: Info */}
                        <div className="p-8 lg:p-12 space-y-8 bg-gray-50 dark:bg-black/20">
                            <h2 className="text-3xl font-bold text-[var(--text-headings)]">Nossas Informações</h2>
                            <ContactInfoCard icon="fa-envelope" title="E-mail" text="contato@publixy.app" />
                            <ContactInfoCard icon="fa-phone" title="Telefone" text="+55 (27) 99887-0668" />
                        </div>

                        {/* Right Side: Form */}
                        <div className="p-8 lg:p-12">
                             {formStatus === 'success' ? (
                                <div className="text-center py-10 animate-fadeInUp flex flex-col items-center justify-center h-full">
                                    <i className="fas fa-check-circle text-5xl text-green-500 mb-4"></i>
                                    <h3 className="text-2xl font-bold text-[var(--text-headings)]">Mensagem Enviada!</h3>
                                    <p className="text-[var(--text-secondary)] mt-2">Obrigado por entrar em contato. Responderemos em breve.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                    <h2 className="text-3xl font-bold text-[var(--text-headings)] mb-4">Envie uma Mensagem</h2>
                                    <div className="space-y-1">
                                        <label htmlFor="name" className="block text-sm font-medium text-[var(--text-secondary)]">Nome</label>
                                        <input type="text" id="name" name="name" className={`w-full form-input ${errors.name ? 'form-input--invalid' : ''}`} value={formData.name} onChange={handleChange} onBlur={handleBlur} />
                                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label htmlFor="email" className="block text-sm font-medium text-[var(--text-secondary)]">E-mail</label>
                                        <input type="email" id="email" name="email" className={`w-full form-input ${errors.email ? 'form-input--invalid' : ''}`} value={formData.email} onChange={handleChange} onBlur={handleBlur} />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                     <div className="space-y-1">
                                        <label htmlFor="message" className="block text-sm font-medium text-[var(--text-secondary)]">Mensagem</label>
                                        <textarea id="message" name="message" rows={5} className={`w-full form-textarea ${errors.message ? 'form-textarea--invalid' : ''}`} value={formData.message} onChange={handleChange} onBlur={handleBlur}></textarea>
                                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                    </div>
                                    <div>
                                        <button type="submit" className="w-full btn-primary" disabled={formStatus === 'submitting'}>
                                            {formStatus === 'submitting' ? <span className="loading-dots">A Enviar</span> : 'Enviar Mensagem'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-[var(--text-headings)] text-center mb-8">Nossos Escritórios</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {offices.map(office => (
                        <AddressCard key={office.country} flag={office.flag} country={office.country} addressLines={office.lines} />
                    ))}
                </div>
            </section>
            
            <section className="max-w-5xl mx-auto">
                 <h2 className="text-3xl font-bold text-[var(--text-headings)] text-center mb-8">Nossa Localização Principal (Brasil)</h2>
                 <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200/80 dark:border-slate-700">
                     <iframe
                        title="Localização da Publixy no Rio de Janeiro, Brasil"
                        className="w-full h-96 border-0 map-iframe"
                        loading="lazy"
                        allowFullScreen
                        src="https://maps.google.com/maps?q=Av.%20Atl%C3%A2ntica,%201500%20-%20Copacabana,%20Rio%20de%20Janeiro%20-%20RJ,%2022021-001&t=&z=15&ie=UTF8&iwloc=&output=embed">
                    </iframe>
                </div>
            </section>

        </div>
    );
};

export default ContactPage;