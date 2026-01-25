import { useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [conversationId] = useState(() => {
    const saved = localStorage.getItem("conversationId");
    if (saved) return saved;
    const newId = uuidv4();
    localStorage.setItem("conversationId", newId);
    return newId;
  });

  const messagesEndRef = useRef(null);
  const lastMessagesCount = useRef(0);

  const playNotificationSound = () => {
    const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3");
    audio.volume = 0.5;
    audio.play().catch(() => {});
  };

  useEffect(() => {
    const savedName = localStorage.getItem("chatUserName");
    if (savedName) setName(savedName);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("https://masrcure-server.vercel.app/api/messages");
        const data = await res.json();
        if (data.success) {
          const filtered = data.data.filter((msg) => msg.conversationId === conversationId);
          if (filtered.length > lastMessagesCount.current) {
            const lastMsg = filtered[filtered.length - 1];
            if (lastMsg.senderType === "admin" && lastMessagesCount.current !== 0) {
              playNotificationSound();
            }
            setMessages(filtered);
            lastMessagesCount.current = filtered.length;
            scrollToBottom();
          }
        }
      } catch (err) { console.log(err); }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 2000);
    return () => clearInterval(interval);
  }, [conversationId]);

  const sendMessage = async () => {
    if (!name || !message.trim()) return;
    try {
      const res = await fetch("https://masrcure-server.vercel.app/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: name,
          senderType: "user",
          message,
          conversationId,
        }),
      });
      const data = await res.json();
      if (data.success) setMessage("");
    } catch (err) { console.log(err); }
  };

  return (
    <>
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} className="fixed bottom-5 right-5 w-14 h-14 rounded-full bg-emerald-500 text-white text-2xl shadow-lg z-50 flex items-center justify-center">💬</button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 w-80 h-[450px] bg-white rounded-xl shadow-xl flex flex-col z-50 border overflow-hidden font-sans" dir="rtl">
          {/* Header */}
          <div className="bg-emerald-500 text-white p-3 flex justify-between items-center">
            <span className="font-bold text-sm">MasrCure Chat</span>
            <button onClick={() => setIsOpen(false)} className="font-bold">✖</button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg._id} className={`flex ${msg.senderType === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-lg text-sm max-w-[75%] shadow-sm ${msg.senderType === "user" ? "bg-emerald-500 text-white rounded-br-none" : "bg-white text-black border border-gray-200 rounded-bl-none"}`}>
                  
                  {/* اسم المرسل */}
                  <div className={`font-bold text-[10px] mb-1 ${msg.senderType === "user" ? "text-emerald-100" : "text-emerald-600"}`}>
                    {msg.senderType === "admin" ? "إدارة مصر كيور" : msg.senderName}
                  </div>

                  {/* نص الرسالة */}
                  <div className="leading-relaxed">{msg.message}</div>

                  {/* الوقت (الذي عاد مرة أخرى) */}
                  <div className={`text-[8px] mt-1 text-left opacity-70 ${msg.senderType === "user" ? "text-white" : "text-gray-500"}`}>
                    {new Date(msg.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t bg-white flex flex-col gap-2">
            <input
              type="text"
              placeholder="اسمك"
              value={name}
              onChange={(e) => { setName(e.target.value); localStorage.setItem("chatUserName", e.target.value); }}
              className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm text-black focus:outline-emerald-500"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="اكتب رسالتك..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm text-black focus:outline-emerald-500"
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className={`px-4 rounded-md text-sm font-bold transition-all ${
                  !message.trim() 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-md"
                }`}
              >
                إرسال
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingWhatsApp;