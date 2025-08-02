import './ChatWindow.css';

function ChatWindow({ messages }) {
    return (
        <div className="chat-window">
            {messages.map((msg, index) => (
                <div
                    key={index}
                    className={`chat-message ${msg.role === 'user' ? 'user-message' : 'assistant-message'}`}
                >
                    <p className="chat-role">
                        {msg.role === 'user' ? "🧑 You:" : "🤖 BeeCue:"}
                    </p>
                    <p className="chat-content">{msg.content}</p>
                </div>
            ))}
        </div>
    );
}

export default ChatWindow;
