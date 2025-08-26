
import React, { useState, useCallback } from 'react';
import PromptEngine from './components/PromptEngine';
import Editor from './components/Editor';
import Toast from './components/Toast';
import { generatePostIdea, improveCaption } from './services/geminiService';
import type { PromptData, PostIdea, ToastState } from './types';
import { TONE_OPTIONS, FORMAT_OPTIONS } from './constants';

const App: React.FC = () => {
    const initialPromptData: PromptData = {
        audience: '',
        painPoint: '',
        cta: '',
        keywords: '',
        tone: TONE_OPTIONS[0],
        captionFormat: FORMAT_OPTIONS[0].value,
    };

    const [promptData, setPromptData] = useState<PromptData>(initialPromptData);
    const [postIdea, setPostIdea] = useState<PostIdea | null>(null);
    const [editorContent, setEditorContent] = useState<string>('');
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [isImproving, setIsImproving] = useState<boolean>(false);
    const [toast, setToast] = useState<ToastState>(null);

    const showToast = (message: string, type: 'success' | 'error' = 'success') => {
        setToast({ message, type, key: Date.now() });
    };

    const handleGenerate = useCallback(async () => {
        const { audience, painPoint, cta, keywords } = promptData;
        if (!audience || !painPoint || !cta || !keywords) {
            showToast("Please fill out all fields in the Smart Prompt Engine.", 'error');
            return;
        }

        setIsGenerating(true);
        setPostIdea(null);
        setEditorContent('');

        try {
            const result = await generatePostIdea(promptData);
            setPostIdea(result);
            const finalHashtags = `${result.hashtags} #SunLifePH #JanusUnit`;
            setEditorContent(`${result.caption}\n\n${finalHashtags}`);
        } catch (error) {
            console.error("Error calling Gemini API:", error);
            showToast("Oops! Something went wrong. Please try again.", 'error');
        } finally {
            setIsGenerating(false);
        }
    }, [promptData]);

    const handleImprove = useCallback(async () => {
        if (!editorContent.trim()) {
            showToast("Editor is empty. Please enter some text to improve.", 'error');
            return;
        }

        setIsImproving(true);
        try {
            const improvedText = await improveCaption(editorContent);
            setEditorContent(improvedText);
        } catch (error) {
            console.error("Error improving text:", error);
            showToast("Sorry, there was an error improving the text.", 'error');
        } finally {
            setIsImproving(false);
        }
    }, [editorContent]);

    const handleCopy = useCallback(() => {
        if (!editorContent) return;

        navigator.clipboard.writeText(editorContent).then(() => {
            showToast("Copied to clipboard!");
        }).catch(err => {
            console.error('Copy failed:', err);
            showToast("Failed to copy text.", 'error');
        });
    }, [editorContent]);

    const handleClear = useCallback(() => {
        setPromptData(initialPromptData);
        setPostIdea(null);
        setEditorContent('');
    }, []);

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-6xl">
            <header className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#eaab00] to-[#ffcb05]">
                    Caption Command Center
                </h1>
                <p className="text-gray-500 mt-2">Your AI assistant, trained on your brand voice.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <PromptEngine
                    promptData={promptData}
                    setPromptData={setPromptData}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                />
                <Editor
                    postIdea={postIdea}
                    editorContent={editorContent}
                    setEditorContent={setEditorContent}
                    onImprove={handleImprove}
                    isImproving={isImproving}
                    onCopy={handleCopy}
                    onClear={handleClear}
                    isGenerating={isGenerating}
                />
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />}
        </div>
    );
};

export default App;
