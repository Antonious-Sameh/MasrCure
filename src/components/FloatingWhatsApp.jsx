import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid"; // عشان نولد conversationId

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState("");

  // توليد conversationId لو جديد
  useEffect(() => {
    let id = localStorage.getItem("conversationId");
    if (!id) {
      id = uuidv4();
      localStorage.setItem("conversationId", id);
    }
    setConversationId(id);
  }, []);

  // جلب الرسائل كل 2 ثانية (للتحديث Live)
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/messages");
        const data = await res.json();
        if (data.success) {
          // جلب الرسائل الخاصة بالـ conversationId الحالي
          const convoMessages = data.data.filter(
            (msg) => msg.conversationId === conversationId
          );
          setMessages(convoMessages);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 2000);
    return () => clearInterval(interval);
  }, [conversationId]);

  // إرسال رسالة
  const sendMessage = async () => {
    if (!name || !message) return;

    try {
      const res = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: name,
          senderType: "user", // الزائر
          message,
          conversationId,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage(""); // يمسح الصندوق بعد الإرسال
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {/* زرار الفتح */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "#00bfa5",
            color: "white",
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            fontSize: "24px",
            border: "none",
            cursor: "pointer",
          }}
        >
          💬
        </button>
      )}

      {/* نافذة الشات */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "300px",
            height: "400px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "#00bfa5",
              color: "white",
              padding: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
            }}
          >
            <strong>Chat</strong>
            <button onClick={() => setIsOpen(false)}>❌</button>
          </div>

          <div
            style={{
              flexGrow: 1,
              padding: "10px",
              overflowY: "auto",
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg._id}
                style={{
                  marginBottom: "8px",
                  textAlign: msg.senderType === "user" ? "left" : "right",
                }}
              >
                <strong>{msg.senderName}</strong>: {msg.message}
              </div>
            ))}
          </div>

          <div style={{ padding: "10px", borderTop: "1px solid #ccc" }}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", marginBottom: "5px" }}
            />
            <input
              type="text"
              placeholder="Type your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ width: "100%", marginBottom: "5px" }}
            />
            <button onClick={sendMessage} style={{ width: "100%" }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingChat;
