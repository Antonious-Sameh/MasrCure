import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, User, Lock, AlertCircle, Loader2 } from "lucide-react"; // لو مش عندك نزل مكتبة lucide-react

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://masrcure-server.vercel.app/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("isAdminLoggedIn", "true");
        navigate("/admin/dashboard");
      } else {
        setError("بيانات الدخول غير صحيحة، يرجى المحاولة مرة أخرى.");
      }
    } catch (err) {
      setError("عذراً، حدث خطأ في الخادم. تأكد من اتصال الـ Backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-md">
        {/* كارت اللوجن */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-800 p-8">
          
          {/* اللوجو أو العنوان */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-4">
              <LogIn size={32} />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">تسجيل دخول المشرف</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">مرحباً بك مجدداً في مصر كيور</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* حقل اسم المستخدم */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mr-1">اسم المستخدم</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pr-10 pl-3 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="admin_masrcure"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mr-1">كلمة المرور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pr-10 pl-3 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* تنبيه الخطأ */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs rounded-lg border border-red-100 dark:border-red-900/30">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            {/* زر الدخول */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 dark:shadow-none transition-all active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "دخول لوحة التحكم"
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center mt-6 text-slate-400 dark:text-slate-600 text-xs">
          © 2026 MasrCure Medical Team. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;