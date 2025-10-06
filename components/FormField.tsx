import React from 'react';
import AIAssistButton from './AIAssistButton';
import CustomSelect from './CustomSelect';

interface FormFieldProps {
    name: string;
    label: string;
    icon: string;
    iconColor: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    type?: 'text' | 'textarea' | 'select' | 'url' | 'number';
    placeholder?: string;
    error?: string;
    onAIAssist?: () => void;
    isAILoading?: boolean;
    options?: string[];
    rows?: number;
    min?: number;
    max?: number;
    helpText?: string;
}

const FormField: React.FC<FormFieldProps> = ({
    name,
    label,
    icon,
    iconColor,
    value,
    onChange,
    onBlur,
    type = 'text',
    placeholder,
    error,
    onAIAssist,
    isAILoading = false,
    options,
    rows,
    min,
    max,
    helpText,
}) => {
    const inputClasses = `w-full form-input p-3 text-base ${onAIAssist ? 'rounded-r-none' : ''} ${error ? 'form-input--invalid' : ''}`;
    const textareaClasses = `w-full form-textarea p-3 text-base ${onAIAssist ? 'rounded-r-none' : ''} ${error ? 'form-textarea--invalid' : ''}`;
    
    const handleCustomSelectChange = (newValue: string) => {
        const syntheticEvent = {
            target: { name, value: newValue },
        } as React.ChangeEvent<HTMLSelectElement>;
        onChange(syntheticEvent);
    };

    const handleCustomSelectBlur = () => {
        if (onBlur) {
            const syntheticEvent = {
                target: { name, value },
            } as React.FocusEvent<HTMLSelectElement>;
            onBlur(syntheticEvent);
        }
    };


    const renderInput = () => {
        switch (type) {
            case 'textarea':
                return (
                    <textarea
                        id={name}
                        name={name}
                        rows={rows || 3}
                        className={textareaClasses}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        onBlur={onBlur}
                    />
                );
            case 'select':
                return (
                    <CustomSelect
                        id={name}
                        name={name}
                        options={options || []}
                        value={value as string}
                        onChange={handleCustomSelectChange}
                        onBlur={handleCustomSelectBlur}
                    />
                );
            case 'number':
                 return (
                     <input
                        type="number"
                        id={name}
                        name={name}
                        min={min}
                        max={max}
                        className={inputClasses}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        onBlur={onBlur}
                    />
                 );
            default:
                return (
                     <input
                        type={type}
                        id={name}
                        name={name}
                        className={inputClasses}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        onBlur={onBlur}
                    />
                );
        }
    };

    return (
        <div className="space-y-1">
            <label htmlFor={name} className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group">
                <i className={`fas ${icon} w-6 text-center text-lg mr-2 ${iconColor} icon-interactive`}></i>
                {label}
            </label>
            <div className={type !== 'select' ? 'flex' : ''}>
                {renderInput()}
                {type !== 'select' && onAIAssist && (
                    <AIAssistButton onClick={onAIAssist} isLoading={isAILoading || false} />
                )}
            </div>
            {helpText && !error && <p className="text-xs text-slate-500 mt-1">{helpText}</p>}
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export default FormField;