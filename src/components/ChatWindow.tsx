import { useEffect, useRef } from 'react';
import { HamsterAvatar } from './HamsterAvatar';

export interface Message {
    id: string;
    text: string;
    sender: 'user' | 'hamster';
    timestamp: number;
}

interface ChatWindowProps {
    messages: Message[];
}

export const ChatWindow = ({ messages }: ChatWindowProps) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="chat-window">
            {messages.length === 0 && (
                <div style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>
                    <HamsterAvatar size="large" />
                    <p style={{ marginTop: '10px' }}>ハムスターとお話ししよう！</p>
                </div>
            )}
            {messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.sender}`}>
                    {msg.sender === 'hamster' && <HamsterAvatar />}
                    <div className="message-bubble">
                        {msg.text}
                    </div>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
    );
};
