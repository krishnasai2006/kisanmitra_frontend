import React, { useState, useRef, useEffect } from 'react';
import './AiChat.css'; // Add the CSS specific to this file here

const AiChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    const text = inputText.trim();
    if (!text) return;

    const newMessages = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    setInputText("");

    try {
      const res = await fetch("http://localhost:5000/api/users/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      setMessages([...newMessages, { sender: 'ai', text: data.reply }]);
    } catch (err) {
      setMessages([...newMessages, { sender: 'ai', text: "AI service error" }]);
    }
  };

  return (
    <div className="chat-container-wrapper">
      <div className="chat-container">
        <h2>🤖 AI Farming Assistant</h2>
        
        <div id="chat" className="chat-box">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <b>{msg.sender === 'user' ? 'You:' : 'AI:'}</b> {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="input-area">
          <input 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about crops, pests, fertilizers..." 
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default AiChat;