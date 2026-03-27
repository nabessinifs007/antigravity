import { useState } from 'react';

interface MessageInputProps {
    onSendMessage: (text: string) => void;
    disabled?: boolean;
}

export const MessageInput = ({ onSendMessage, disabled }: MessageInputProps) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim() && !disabled) {
            onSendMessage(text);
            setText('');
        }
    };

    return (
        <form className="message-input-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="ハムスターに話しかけてね..."
                disabled={disabled}
            />
            <button type="submit" disabled={disabled || !text.trim()}>
                送信
            </button>
        </form>
    );
};
