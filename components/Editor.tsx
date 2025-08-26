
import React, { useRef, useEffect } from 'react';
import type { PostIdea } from '../types';
import { FONT_MAPS } from '../constants';
import { EditIcon, CopyIcon, ImproveIcon } from './icons';

interface EditorProps {
    postIdea: PostIdea | null;
    editorContent: string;
    setEditorContent: (content: string) => void;
    onImprove: () => void;
    isImproving: boolean;
    onCopy: () => void;
    onClear: () => void;
    isGenerating: boolean;
}

const convertText = (text: string, style: string): string => {
    const map = FONT_MAPS[style];
    if (!map) return text;
    return text.split('').map(char => map[char] || char).join('');
};

const applyStyle = (style: string) => {
    const selection = window.getSelection();
    if (!selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    const selectedText = range.toString();
    if (selectedText) {
        const styledText = convertText(selectedText, style);
        // Using execCommand for contentEditable as it's the simplest way to replace selected text
        // while maintaining the caret position.
        document.execCommand('insertText', false, styledText);
    }
};

const Editor: React.FC<EditorProps> = ({ postIdea, editorContent, setEditorContent, onImprove, isImproving, onCopy, onClear, isGenerating }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        if (editorRef.current && editorContent !== editorRef.current.innerText) {
            editorRef.current.innerText = editorContent;
        }
    }, [editorContent]);
    
    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
        setEditorContent(e.currentTarget.innerText);
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 flex flex-col">
            <h2 className="text-2xl font-semibold mb-6 flex items-center text-[#004c6c]">
                <EditIcon />
                2. Style & Copy
            </h2>

            <div className="mb-4 p-4 bg-slate-50 rounded-lg border border-gray-200">
                {!postIdea && !isGenerating && (
                    <div className="text-gray-500 text-sm italic">
                        Your generated post idea will appear here.
                    </div>
                )}
                {isGenerating && (
                     <div className="text-gray-500 text-sm italic">
                        Crafting a post for you, my friend... ✨
                    </div>
                )}
                {postIdea && !isGenerating && (
                    <div>
                        <h3 className="text-lg font-semibold text-[#004c6c] mb-2">🖼️ Suggested Image</h3>
                        <p className="text-gray-600 text-sm mb-4">{postIdea.imageSuggestion}</p>
                        <h3 className="text-lg font-semibold text-[#004c6c] mb-2">✍️ Caption & Hashtags</h3>
                        <p className="text-xs text-gray-500 italic mb-3">💡 <b>Pro-Tip:</b> Always read and personalize the caption to match your voice!</p>
                    </div>
                )}
            </div>

            <div className="bg-slate-50 border border-gray-300 rounded-t-lg p-2 flex flex-wrap items-center gap-2">
                <button onClick={() => applyStyle('bold')} className="style-btn px-3 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded text-[#004c6c]"><b>B</b></button>
                <button onClick={() => applyStyle('italic')} className="style-btn px-3 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded text-[#004c6c]"><i>I</i></button>
                <button onClick={() => applyStyle('boldItalic')} className="style-btn px-3 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded text-[#004c6c]"><b><i>BI</i></b></button>
                <select onChange={(e) => { if (e.target.value) { applyStyle(e.target.value); e.target.selectedIndex = 0; } }} className="style-select bg-white hover:bg-gray-100 border border-gray-300 rounded px-3 py-1 text-[#004c6c] text-sm focus:outline-none">
                    <option value="">More Fonts</option>
                    <option value="script">Script</option>
                    <option value="gothic">Gothic</option>
                    <option value="monospace">Monospace</option>
                    <option value="circled">Circled</option>
                </select>
                <button onClick={onImprove} disabled={isImproving} className="flex-1 text-sm bg-white hover:bg-gray-100 border border-gray-300 rounded py-2 px-3 transition text-[#004c6c] disabled:bg-gray-200 disabled:cursor-not-allowed flex items-center justify-center">
                   {isImproving ? 'Improving...' : <><ImproveIcon /> Improve Text</>}
                </button>
            </div>
            
            <div
                ref={editorRef}
                contentEditable={true}
                onInput={handleInput}
                className="editor w-full h-64 bg-slate-50 border-x border-b border-gray-300 p-4 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#eaab00] overflow-y-auto rounded-b-lg text-[#004c6c]"
            ></div>

            <div className="mt-4 flex flex-col sm:flex-row gap-4">
                <button onClick={onCopy} className="flex-1 bg-[#eaab00] hover:bg-[#ffcb05] text-[#004c6c] font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center shadow-md hover:shadow-lg">
                    <CopyIcon />
                    Copy to Clipboard
                </button>
                <button onClick={onClear} className="flex-1 bg-[#00b4bd] hover:bg-[#00a0a8] text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out shadow-md hover:shadow-lg">
                    Clear Editor
                </button>
            </div>
        </div>
    );
};

export default Editor;
