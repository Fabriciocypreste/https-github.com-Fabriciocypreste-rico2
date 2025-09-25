import React, { useState } from 'react';

const ContactInfoCard: React.FC<{ icon: string; title: string; text: string }> = ({ icon, title, text }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 bg-purple-100 dark:bg-purple-900/50 p-4 rounded-full">
            <i className={`fas ${icon} text-xl text-purple-600 dark:text-purple-400`}></i>
        </div>
        <div>
            <h3 className="text-lg font-semibold text-[var(--text-headings)]">{title}</h3>
            <p className="text-[var(--text-secondary)]">{text}</p>
        </div>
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

    return (
        <div className="space-y-16">
            <section className="text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--text-headings)]">Entre em Contato</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-[var(--text-secondary)]">
                    Tem alguma dúvida, sugestão ou precisa de ajuda? A nossa equipa está pronta para o atender.
                </p>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                    <ContactInfoCard icon="fa-envelope" title="E-mail" text="contato@publixy.app" />
                    <ContactInfoCard icon="fa-phone" title="Telefone" text="+55 (27) 99887-0668" />
                    <ContactInfoCard icon="fa-map-marker-alt" title="Endereço" text="Escritório Virtual, Brasil" />
                </div>

                <div className="bg-white/75 dark:bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-200/80 dark:border-slate-700">
                    {formStatus === 'success' ? (
                        <div className="text-center py-10 animate-fadeInUp">
                            <i className="fas fa-check-circle text-5xl text-green-500 mb-4"></i>
                            <h3 className="text-2xl font-bold text-[var(--text-headings)]">Mensagem Enviada!</h3>
                            <p className="text-[var(--text-secondary)] mt-2">Obrigado por entrar em contato. Responderemos em breve.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
            </section>
        </div>
    );
};

export default ContactPage;