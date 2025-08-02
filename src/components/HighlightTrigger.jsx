import { useEffect, useState } from 'react';
import './HighlightTrigger.css';

function HighlightTrigger({ onHighlight }) {
    const [visible, setVisible] = useState(false);
    const [selectedText, setSelectedText] = useState('');

    useEffect(() => {
        const handleMouseUp = () => {
            const text = window.getSelection().toString().trim();
            if (text.length > 0) {
                setSelectedText(text);
                setVisible(true);
            } else {
                setVisible(false);
                setSelectedText('');
            }
        };

        document.addEventListener('mouseup', handleMouseUp);
        return () => document.removeEventListener('mouseup', handleMouseUp);
    }, []);

    const handleClick = () => {
        if (selectedText) {
            onHighlight(selectedText); // Send to FloatingAssistant
            setVisible(false);
        }
    };

    return (
        visible && (
            <div className="highlight-popup" onClick={handleClick}>
                🐝 Ask BeeCue
            </div>
        )
    );
}

export default HighlightTrigger;
