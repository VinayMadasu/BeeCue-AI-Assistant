import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import PromptBar from "./components/PromptBar";
import { sendToOpenAI } from "./utils/api";
import FloatingAssistant from "./components/FloatingAssistant";
import DarkModeToggle from "./components/DarkModeToggle";
import './App.css';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [highlightedText, setHighlightedText] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "👋 Welcome to BeeCue! Highlight or ask anything." }
  ]);

  // ✅ Sends message to main chat
  const handleSend = async (newMessage) => {
    const updatedMessages = [...messages, { role: "user", content: newMessage }];
    setMessages(updatedMessages);

    const aiReply = await sendToOpenAI(newMessage);
    setMessages([...updatedMessages, { role: "assistant", content: aiReply }]);
  };

  // ✅ Highlight detection: sets text when user selects something
  useEffect(() => {
    const handleMouseUp = () => {
      const selection = window.getSelection().toString().trim();
      if (selection.length > 2) {
        setHighlightedText(selection);
      } else {
        setHighlightedText(""); // Clear if small or none
      }
    };

    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className={`app-container ${isDark ? "dark-mode" : ""}`}>
      {/* Sidebar */}
      <Sidebar
        sessions={[
          { id: 1, title: "Welcome Chat" },
          { id: 2, title: "Code Fix Tip" },
          { id: 3, title: "Version 2 – Edited" }
        ]}
        onSelect={() => { }}
      />

      {/* Main content */}
      <div className="main-content">
        <h1 className="header">BeeCue is Alive! 🐝</h1>
        <ChatWindow messages={messages} />
        <PromptBar onSend={handleSend} />
      </div>

      <DarkModeToggle />

      {/* Floating AI Assistant */}
      <FloatingAssistant
        onSend={async (input) => {
          try {
            const reply = await sendToOpenAI(input);
            return reply;
          } catch (error) {
            return "⚠️ Failed to get response.";
          }
        }}
        highlightedText={highlightedText}
      />

    </div>
  );
}

export default App;
