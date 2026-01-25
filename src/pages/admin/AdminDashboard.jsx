import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LogOut, MessageSquare, Send, Search, ShieldCheck, ChevronLeft, BellRing
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext"; 
import { Button } from "@/components/ui/button";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage(); 
  const isRtl = language === "ar";

  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [seenMap, setSeenMap] = useState(JSON.parse(localStorage.getItem("seenMap")) || {});

  const messagesEndRef = useRef(null);
  const lastMessageCount = useRef(0);

  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
      navigate("/admin/login");
    }
  }, [navigate]);

  const playNotificationSound = () => {
    const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3");
    audio.volume = 1.0;
    audio.play().catch(() => {});
  };

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("https://masrcure-server.vercel.app/api/messages");
        const data = await res.json();
        if (data.success) {
          if (data.data.length > lastMessageCount.current) {
            const lastMsg = data.data[data.data.length - 1];
            if (lastMsg.senderType === "user" && lastMessageCount.current !== 0) {
              playNotificationSound();
              if ("Notification" in window && Notification.permission === "granted") {
                new Notification(`رسالة جديدة: ${lastMsg.senderName}`, { body: lastMsg.message });
              }
            }
            lastMessageCount.current = data.data.length;
          }
          setMessages(data.data);
        }
      } catch (err) { console.error(err); }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  // المنطق المحدث: تثبيت اسم العميل في القائمة
useEffect(() => {
  const grouped = {};

  messages.forEach(msg => {
    const convId = msg.conversationId;

    if (!grouped[convId]) {
      grouped[convId] = {
        id: convId,
        customerName: msg.senderType === "user" ? msg.senderName : "",
        lastMessage: msg.message,
        lastSender: msg.senderType,
        lastTime: msg.createdAt,
      };
    } else {
      // ✅ الاسم يتحدد مرة واحدة فقط من أول USER
      if (
        msg.senderType === "user" &&
        !grouped[convId].customerName
      ) {
        grouped[convId].customerName = msg.senderName;
      }

      // تحديث آخر رسالة
      if (new Date(msg.createdAt) > new Date(grouped[convId].lastTime)) {
        grouped[convId].lastMessage = msg.message;
        grouped[convId].lastSender = msg.senderType;
        grouped[convId].lastTime = msg.createdAt;
      }
    }
  });

  setConversations(
    Object.values(grouped).sort(
      (a, b) => new Date(b.lastTime) - new Date(a.lastTime)
    )
  );
}, [messages]);


  const filteredConversations = conversations.filter(conv => 
    conv.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openConversation = (convId, lastMsgId) => {
    setActiveConversation(convId);
    const updated = { ...seenMap, [convId]: lastMsgId };
    setSeenMap(updated);
    localStorage.setItem("seenMap", JSON.stringify(updated));
  };

  const sendReply = async () => {
    if (!reply.trim() || !activeConversation) return;
    setLoading(true);
    try {
      await fetch("https://masrcure-server.vercel.app/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: "إدارة مصر كيور",
          senderType: "admin",
          message: reply,
          conversationId: activeConversation,
        }),
      });
      setReply("");
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const currentMessages = messages.filter(m => m.conversationId === activeConversation);
  const activeChatInfo = conversations.find(c => c.id === activeConversation);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-sans" dir={isRtl ? "rtl" : "ltr"}>
      
      {/* SIDEBAR */}
      <aside className={`${activeConversation ? 'hidden md:flex' : 'flex'} w-full md:w-[380px] flex-col bg-white dark:bg-slate-900 border-x border-slate-100 dark:border-slate-800 z-30 shadow-xl`}>
        <div className="p-6 border-b border-slate-50 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg font-bold">MC</div>
              <h1 className="font-black text-xl text-slate-800 dark:text-white">مصر كيور</h1>
            </div>
            <Button variant="ghost" size="icon" onClick={() => {localStorage.removeItem("isAdminLoggedIn"); navigate("/admin/login");}} className="text-slate-400 hover:text-red-500">
              <LogOut size={20} />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="ابحث عن مريض..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-2 pr-11 pl-4 text-sm outline-none focus:border-emerald-500 dark:text-white transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {filteredConversations.map(conv => {
            const isUnread = conv.lastSender === "user" && seenMap[conv.id] !== conv.lastMessageId;
            const isActive = conv.id === activeConversation;
            return (
              <button
                key={conv.id}
                onClick={() => openConversation(conv.id, conv.lastMessageId)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
              >
                <div className="relative">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                    {conv.customerName.charAt(0)}
                  </div>
                  {isUnread && <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full animate-pulse"></span>}
                </div>
                <div className="flex-1 text-right overflow-hidden">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm truncate">{conv.customerName}</span>
                    <span className="text-[10px] opacity-60">{new Date(conv.lastTime).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-xs truncate opacity-70">{conv.lastMessage}</p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* MAIN CHAT */}
      <main className="flex-1 flex flex-col bg-white dark:bg-slate-950">
        {activeConversation ? (
          <div className="flex flex-col h-full">
            <header className="h-[70px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setActiveConversation(null)} className="md:hidden">
                  <ChevronLeft />
                </Button>
                <h3 className="font-black text-slate-800 dark:text-white">{activeChatInfo?.customerName}</h3>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30 dark:bg-slate-950/30">
              {currentMessages.map((msg) => {
                const isAdmin = msg.senderType === "admin";
                return (
                  <div key={msg._id} className={`flex flex-col ${isAdmin ? "items-start" : "items-end"}`}>
                    {/* اسم صاحب الرسالة */}
                    <span className="text-[10px] font-bold text-slate-400 mb-1 px-2 uppercase">
                      {isAdmin ? "الإدارة" : msg.senderName}
                    </span>
                    <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl shadow-sm text-sm ${isAdmin ? "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border dark:border-slate-700 rounded-tl-none" : "bg-emerald-600 text-white rounded-tr-none"}`}>
                      {msg.message}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 px-1 italic">
                      {new Date(msg.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <footer className="p-4 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
              <div className="max-w-4xl mx-auto flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-2xl p-1.5">
                <input
                  type="text"
                  placeholder="اكتب ردك هنا..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendReply()}
                  className="flex-1 bg-transparent outline-none px-4 py-2 text-sm dark:text-white"
                />
                <Button onClick={sendReply} disabled={loading || !reply.trim()} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
                  {loading ? "..." : <Send size={18} />}
                </Button>
              </div>
            </footer>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12 opacity-50">
            <MessageSquare size={48} className="mb-4 text-slate-300" />
            <h2 className="text-xl font-bold dark:text-white">اختر محادثة للبدء</h2>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;