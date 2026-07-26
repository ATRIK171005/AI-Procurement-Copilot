"use client";

import { useState } from 'react';

export default function TemperatureSlider() {
    const [temp, setTemp] = useState("0.2");

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <label className="font-label-md text-label-md text-on-surface font-semibold">Temperature</label>
                <span className="font-label-md text-label-md text-primary">{temp}</span>
            </div>
            <input 
                className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary" 
                max="1" 
                min="0" 
                step="0.1" 
                type="range" 
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
            />
            <p className="mt-2 font-caption text-caption text-on-surface-variant">Lower values are more deterministic and precise for legal/procurement analysis.</p>
        </div>
    );
}
