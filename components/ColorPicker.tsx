import React, { useRef } from 'react';

interface ColorPickerProps {
    label: string;
    color: string;
    onChange: (color: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ label, color, onChange }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div>
            <label className="block text-sm font-medium text-slate-400 capitalize">{label.replace(/([A-Z])/g, ' $1').replace(/--/g, ' ')}</label>
            <div className="mt-1 flex items-center gap-2">
                <div
                    className="w-10 h-10 rounded-md border border-slate-600 cursor-pointer"
                    style={{ backgroundColor: color }}
                    onClick={() => inputRef.current?.click()}
                />
                <input
                    type="text"
                    value={color}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full form-input text-sm !bg-slate-800 border-slate-700 !text-white"
                />
                <input
                    type="color"
                    ref={inputRef}
                    value={color}
                    onChange={(e) => onChange(e.target.value)}
                    className="absolute opacity-0 pointer-events-none"
                />
            </div>
        </div>
    );
};

export default ColorPicker;
