import { useState, useEffect, useRef } from "react";

const ChatPage = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch("https://masrcure-server.vercel.app/api/messages");
      const data = await res.json();
      if (data.success) setMessages(data.data);
    } catch (err) { console.log(err); }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!name || !message.trim()) return;
    try {
      const res = await fetch("https://masrcure-server.vercel.app/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderName: name, senderType: "user", message }),
      });
      const data = await res.json();
      if (data.success) { setMessage(""); fetchMessages(); }
    } catch (err) { console.log(err); }
  };

  return (
    <div className="flex flex-col h-[90vh] max-w-2xl mx-auto border shadow-2xl bg-white my-5 rounded-2xl overflow-hidden font-sans" dir="rtl">
      <div className="bg-emerald-600 p-4 text-white font-bold text-center">شات عملاء مصر كيور</div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg) => {
          const isUser = msg.senderType === "user";
          return (
            <div key={msg._id} className={`flex w-full ${isUser ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${
                isUser ? "bg-emerald-600 text-white rounded-tr-none" : "bg-white text-black border border-gray-200 rounded-tl-none"
              }`}>
                <div className={`text-[10px] font-bold mb-1 ${isUser ? "text-emerald-100" : "text-emerald-700"}`}>
                  {isUser ? msg.senderName : "الإدارة"}
                </div>
                <p className="text-sm font-semibold">{msg.message}</p>
                <div className="text-[9px] mt-1 opacity-70 text-left">
                  {new Date(msg.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t bg-white space-y-2">
        <input type="text" placeholder="اسمك" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg text-black outline-none focus:border-emerald-500"/>
        <div className="flex gap-2">
          <input type="text" placeholder="رسالتك..." value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} className="flex-1 p-2 border border-gray-300 rounded-lg text-black outline-none focus:border-emerald-500"/>
          <button onClick={sendMessage} disabled={!message.trim()} className={`px-5 py-2 rounded-lg font-bold ${message.trim() ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>إرسال</button>
        </div>
      </div>
    </div>
  );
};
export default ChatPage;