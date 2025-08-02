import { useState } from 'react';
import './PromptBar.css';

function PromptBar({ onSend }) {
    const [input, setInput] = useState("");

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        onSend(input);
        setInput("");
    };


    return (
        <div className="prompt-bar">
            <textarea
                rows="1"
                className="prompt-input"
                placeholder="Ask BeeCue anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend(e)}
            />

            <button onClick={handleSend} className="prompt-button">
                Send
            </button>
        </div>
    );
}

export default PromptBar;
