
export interface PromptData {
    audience: string;
    painPoint: string;
    cta: string;
    keywords: string;
    tone: string;
    captionFormat: string;
}

export interface PostIdea {
    imageSuggestion: string;
    caption: string;
    hashtags: string;
}

export interface ToastState {
    message: string;
    type: 'success' | 'error';
    key: number;
}
