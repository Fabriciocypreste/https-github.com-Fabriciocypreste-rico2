import React, { useState, useRef, useEffect } from 'react';

interface Option {
    value: string;
    label: string;
}

interface CustomSelectProps {
    options: (string | Option)[];
    value: string;
    onChange: (value: string) => void;
    id?: string;
    name?: string;
    onBlur?: () => void;
    className?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ options, value, onChange, id, name, onBlur, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                if (isOpen) {
                    setIsOpen(false);
                    if (onBlur) onBlur();
                }
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onBlur]);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    const getOption = (opt: string | Option) => {
        return typeof opt === 'string' ? { value: opt, label: opt } : opt;
    };

    const selectedOption = options.map(getOption).find(opt => opt.value === value);
    const selectedLabel = selectedOption ? selectedOption.label : value;

    return (
        <div ref={dropdownRef} className={`relative w-full ${className || ''}`}>
            <button
                type="button"
                id={id}
                name={name}
                className="w-full form-select p-3 text-base text-left flex justify-between items-center"
                onClick={() => setIsOpen(!isOpen)}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span className="truncate">{selectedLabel}</span>
                 <i className={`fas fa-chevron-down text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isOpen && (
                <div className="custom-select-panel" role="listbox">
                    <ul>
                        {options.map(option => {
                            const { value: val, label } = getOption(option);
                            return (
                                <li key={val}>
                                    <button
                                        type="button"
                                        onClick={() => handleSelect(val)}
                                        className="w-full"
                                        role="option"
                                        aria-selected={value === val}
                                    >
                                        <span>{label}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CustomSelect;