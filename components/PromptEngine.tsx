
import React, { useRef, useEffect } from 'react';
import type { PromptData } from '../types';
import { TONE_OPTIONS, FORMAT_OPTIONS } from '../constants';
import { CheckCircleIcon, GenerateIcon, MagicWandIcon } from './icons';

interface PromptEngineProps {
    promptData: PromptData;
    setPromptData: React.Dispatch<React.SetStateAction<PromptData>>;
    onGenerate: () => void;
    isGenerating: boolean;
}

const AutoResizeTextarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const autoGrow = () => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    };

    useEffect(() => {
        autoGrow();
    }, [props.value]);

    return (
        <textarea
            {...props}
            ref={textareaRef}
            rows={1}
            onInput={autoGrow}
            className="w-full bg-slate-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#eaab00] transition text-[#004c6c] text-sm resize-none overflow-hidden min-h-[42px]"
        />
    );
};

const PromptEngine: React.FC<PromptEngineProps> = ({ promptData, setPromptData, onGenerate, isGenerating }) => {
    
    const handleChange = <K extends keyof PromptData,>(key: K, value: PromptData[K]) => {
        setPromptData(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-semibold mb-6 flex items-center text-[#004c6c]">
                <CheckCircleIcon />
                1. Smart Prompt Engine
            </h2>
            <div className="space-y-4">
                <div>
                    <label htmlFor="audience" className="block text-sm font-medium text-gray-600 mb-1">🎯 Target Audience</label>
                    <AutoResizeTextarea id="audience" value={promptData.audience} onChange={(e) => handleChange('audience', e.target.value)} placeholder="e.g., Filipino Breadwinners, Young Professionals" />
                </div>
                <div>
                    <label htmlFor="painPoint" className="block text-sm font-medium text-gray-600 mb-1">😩 Pain Point / Goal</label>
                    <AutoResizeTextarea id="painPoint" value={promptData.painPoint} onChange={(e) => handleChange('painPoint', e.target.value)} placeholder="e.g., Fear of future tuition costs" />
                </div>
                <div>
                    <label htmlFor="cta" className="block text-sm font-medium text-gray-600 mb-1">📣 Call to Action (CTA)</label>
                    <AutoResizeTextarea id="cta" value={promptData.cta} onChange={(e) => handleChange('cta', e.target.value)} placeholder="e.g., Book a free consultation" />
                </div>
                <div>
                    <label htmlFor="keywords" className="block text-sm font-medium text-gray-600 mb-1">💡 Core Message / Keywords</label>
                    <AutoResizeTextarea id="keywords" value={promptData.keywords} onChange={(e) => handleChange('keywords', e.target.value)} placeholder="e.g., Financial Report Card, Health Protection" />
                </div>
                <div>
                    <label htmlFor="tone" className="block text-sm font-medium text-gray-600 mb-1">🎨 Desired Tone</label>
                    <select id="tone" value={promptData.tone} onChange={(e) => handleChange('tone', e.target.value)} className="w-full bg-slate-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#eaab00] transition text-[#004c6c] text-sm">
                        {TONE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="captionFormat" className="block text-sm font-medium text-gray-600 mb-1">✍️ Caption Format</label>
                    <select id="captionFormat" value={promptData.captionFormat} onChange={(e) => handleChange('captionFormat', e.target.value)} className="w-full bg-slate-50 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#eaab00] transition text-[#004c6c] text-sm">
                        {FORMAT_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                </div>
            </div>
            <button
                onClick={onGenerate}
                disabled={isGenerating}
                className="mt-8 w-full bg-[#eaab00] hover:bg-[#ffcb05] text-[#004c6c] font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center shadow-md hover:shadow-lg disabled:bg-yellow-300 disabled:cursor-not-allowed disabled:transform-none"
            >
                {isGenerating ? (
                     <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#004c6c]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Generating...
                     </>
                ) : (
                    <>
                        <MagicWandIcon />
                        Generate Post Idea
                    </>
                )}
            </button>
        </div>
    );
};

export default PromptEngine;
