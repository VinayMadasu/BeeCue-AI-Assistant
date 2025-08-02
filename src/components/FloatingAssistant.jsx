import { useState, useRef, useEffect } from 'react';
import './FloatingAssistant.css';

function FloatingAssistant({ highlightedText, initialX = null, initialY = null, accent = null, onSend }) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const assistantRef = useRef(null);
    const dragHandleRef = useRef(null);

    const defaultX = initialX !== null ? initialX : window.innerWidth - 340;
    const defaultY = initialY !== null ? initialY : window.innerHeight - 380;
    const pos = useRef({ x: defaultX, y: defaultY, offsetX: 0, offsetY: 0 });

    // ✅ Set floating position
    useEffect(() => {
        const el = assistantRef.current;
        if (el) {
            el.style.position = 'fixed';
            el.style.left = `${pos.current.x}px`;
            el.style.top = `${pos.current.y}px`;
        }
    }, [open]);

    // ✅ Prefill highlighted text
    useEffect(() => {
        if (highlightedText && (!open || !input)) {
            setInput(highlightedText);
        }
    }, [highlightedText]);

    // ✅ Setup drag AFTER component mounts
    useEffect(() => {
        const el = assistantRef.current;
        const handle = dragHandleRef.current;

        if (!el || !handle) return;

        const handleMouseDown = (e) => {
            pos.current.offsetX = e.clientX - el.getBoundingClientRect().left;
            pos.current.offsetY = e.clientY - el.getBoundingClientRect().top;
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        };

        const handleMouseMove = (e) => {
            const x = e.clientX - pos.current.offsetX;
            const y = e.clientY - pos.current.offsetY;
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        handle.addEventListener('mousedown', handleMouseDown);
        return () => {
            handle.removeEventListener('mousedown', handleMouseDown);
        };
    }, [open]);

    // ✅ Handle message
    const handleSend = async () => {
        if (!input.trim()) return;
        const userMessage = { role: 'user', content: input };
        setMessages((prev) => [...prev, userMessage, { role: 'assistant', content: 'Typing...' }]);
        const response = await onSend(input);
        setMessages((prev) => [...prev.slice(0, -1), { role: 'assistant', content: response }]);
        setInput('');
    };

    return (
        <div className="floating-assistant" ref={assistantRef}>
            <button
                className="floating-button"
                style={accent ? { backgroundColor: accent } : {}}
                onClick={() => setOpen(!open)}
            >
                {open ? '✖' : '💬'}
            </button>

            {open && (
                <div className="assistant-window">
                    <div className="drag-handle" ref={dragHandleRef}>
                        🟡 BeeCue Mini AI
                    </div>
                    <div className="assistant-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`msg ${msg.role}`}>{msg.content}</div>
                        ))}
                    </div>
                    <div className="assistant-input-area">
                        <input
                            type="text"
                            placeholder="Type here..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button onClick={handleSend}>Send</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default FloatingAssistant;
