import React, { useState, useRef, useEffect } from "react";

function Chatbot() {
  const [chats, setChats] = useState([
    { id: 1, title: "", messages: [] } // First chat empty
  ]);
  const [currentChatId, setCurrentChatId] = useState(1);
  const [input, setInput] = useState("");
  const [showPrompt, setShowPrompt] = useState(true); // default center prompt
  const messagesEndRef = useRef(null);

  const currentChat = chats.find(chat => chat.id === currentChatId);

  // Auto-scroll to latest
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat?.messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    if (showPrompt) setShowPrompt(false);

    const userMsg = { sender: "user", text: input };

    // Update chat messages with only user message for now
    setChats(prev =>
      prev.map(chat =>
        chat.id === currentChatId
          ? {
              ...chat,
              // Set chat title if first message
              title: chat.title || input,
              messages: [...chat.messages, userMsg]
            }
          : chat
      )
    );

    setInput("");

    // Call backend for bot reply
    fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input })
    })
      .then(res => res.json())
      .then(data => {
        const botMsg = { sender: "bot", text: data.reply };

        // Only append bot reply, don't re-add userMsg
        setChats(prev =>
          prev.map(chat =>
            chat.id === currentChatId
              ? { ...chat, messages: [...chat.messages, botMsg] }
              : chat
          )
        );
      })
      .catch(() => {
        const botMsg = { sender: "bot", text: "Server error 😢" };
        setChats(prev =>
          prev.map(chat =>
            chat.id === currentChatId
              ? { ...chat, messages: [...chat.messages, botMsg] }
              : chat
          )
        );
      });
  };

  // Start a new chat
  const handleNewChat = () => {
    const newId = chats.length + 1;
    const newChat = { id: newId, title: "", messages: [] };
    setChats([...chats, newChat]);
    setCurrentChatId(newId);
    setShowPrompt(true); // show default prompt
  };

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h3 style={styles.sideTitle}>Chats</h3>
        <button style={styles.newChatBtn} onClick={handleNewChat}>
          + New Chat
        </button>
        {chats.map(chat => (
          <div
            key={chat.id}
            style={{
              ...styles.chatItem,
              background: chat.id === currentChatId ? "#345eb9" : "#1e293b"
            }}
            onClick={() => setCurrentChatId(chat.id)}
          >
            💬 {chat.title || "New Chat"}
          </div>
        ))}
      </div>

      {/* Chat area */}
      <div style={styles.chatArea}>
        <div style={styles.header}>WorkBot Assistant 🤖</div>
        <div style={styles.messages}>
          {/* Default prompt */}
          {showPrompt && (
            <div
              style={{
                ...styles.defaultPrompt,
                opacity: showPrompt ? 1 : 0,
                transition: "opacity 0.5s"
              }}
            >
              What’s on your mind? I’m here to help…
            </div>
          )}

          {/* Messages */}
          {currentChat.messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.message,
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                background: msg.sender === "user" ? "#3e5fa7" : "#e5e7eb",
                color: msg.sender === "user" ? "white" : "#111827"
              }}
            >
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input box */}
        <div style={styles.inputBox}>
          <input
            style={styles.input}
            placeholder="Type your message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
          />
          <button style={styles.send} onClick={handleSend}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  page: { display: "flex", height: "100vh", fontFamily: "'Inter', sans-serif", background: "#f9fafb" },
  sidebar: { width: "260px", background: "#0f172a", color: "white", padding: "20px" },
  sideTitle: { marginBottom: "12px", fontSize: "18px", fontWeight: "600" },
  newChatBtn: { padding: "8px 12px", marginBottom: "12px", borderRadius: "8px", border: "none", cursor: "pointer", background: "#2a3f6c", color: "white" },
  chatItem: { padding: "12px", borderRadius: "8px", marginBottom: "8px", cursor: "pointer", fontSize: "14px" },
  chatArea: { flex: 1, display: "flex", flexDirection: "column" },
  header: { padding: "18px", borderBottom: "1px solid #e5e7eb", fontSize: "18px", fontWeight: "600", background: "white" },
  messages: { flex: 1, padding: "24px", display: "flex", flexDirection: "column", gap: "12px", overflowY: "auto" },
  message: { maxWidth: "60%", padding: "12px 16px", borderRadius: "18px", fontSize: "14.5px", lineHeight: "1.5" },
  inputBox: { display: "flex", padding: "6px", margin: "24px", borderRadius: "999px", border: "1px solid #254996", background: "#ffffff", boxShadow: "0 4px 12px rgba(188, 56, 179, 0.15)" },
  input: { flex: 1, padding: "14px 18px", borderRadius: "999px", border: "none", outline: "none", fontSize: "15px" },
  send: { marginLeft: "12px", padding: "0 18px", borderRadius: "999px", border: "none", background: "#311e92", color: "white", cursor: "pointer", fontSize: "18px" },
  defaultPrompt: { textAlign: "center", color: "#6b7280", fontSize: "16px", marginTop: "40px" }
};

export default Chatbot;
